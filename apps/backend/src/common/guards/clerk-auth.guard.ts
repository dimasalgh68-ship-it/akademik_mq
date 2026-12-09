import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { createClerkClient, verifyToken } from '@clerk/backend';
import { AuthUserProfile, RoleCode } from '@mq-akademik/shared-types';
import { PrismaService } from '../prisma/prisma.service';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  private readonly logger = new Logger(ClerkAuthGuard.name);

  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      user?: AuthUserProfile;
    }>();

    const authHeader = request.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token autentikasi tidak ditemukan');
    }

    const token = authHeader.slice(7).trim();
    const secretKey = process.env.CLERK_SECRET_KEY;
    if (!secretKey) {
      this.logger.error('CLERK_SECRET_KEY belum dikonfigurasi');
      throw new UnauthorizedException('Konfigurasi autentikasi server belum lengkap');
    }

    let clerkUserId: string;
    try {
      const payload = await verifyToken(token, { secretKey });
      clerkUserId = payload.sub;
    } catch (error) {
      this.logger.warn(`Verifikasi token Clerk gagal: ${(error as Error).message}`);
      throw new UnauthorizedException('Sesi tidak valid atau telah kedaluwarsa');
    }

    let user = await this.prisma.user.findUnique({
      where: { clerkId: clerkUserId },
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: { permission: true },
                },
              },
            },
          },
        },
      },
    });

    if (!user) {
      user = await this.provisionUserFromClerk(clerkUserId, secretKey);
    }

    if (!user.isActive || user.deletedAt) {
      throw new UnauthorizedException('Akun pengguna tidak aktif');
    }

    const roles = user.userRoles.map((ur) => ur.role.code as RoleCode);
    const permissionSet = new Set<string>();
    for (const ur of user.userRoles) {
      for (const rp of ur.role.rolePermissions) {
        permissionSet.add(rp.permission.code);
      }
    }

    request.user = {
      id: user.id,
      clerkId: user.clerkId,
      email: user.email,
      fullName: user.fullName,
      avatarUrl: user.avatarUrl,
      isActive: user.isActive,
      roles,
      permissions: Array.from(permissionSet),
    };

    return true;
  }

  private async provisionUserFromClerk(clerkUserId: string, secretKey: string) {
    const clerk = createClerkClient({ secretKey });
    const clerkUser = await clerk.users.getUser(clerkUserId);

    const primaryEmail =
      clerkUser.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId)
        ?.emailAddress ??
      clerkUser.emailAddresses[0]?.emailAddress ??
      `${clerkUserId}@clerk.local`;

    const fullName =
      [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ').trim() ||
      clerkUser.username ||
      primaryEmail.split('@')[0];

    const existingUserCount = await this.prisma.user.count();
    const bootstrapEmail = process.env.BOOTSTRAP_SUPER_ADMIN_EMAIL?.toLowerCase();
    const isSuperAdmin =
      existingUserCount === 0 ||
      (bootstrapEmail !== undefined && primaryEmail.toLowerCase() === bootstrapEmail);

    const targetRoleCode = isSuperAdmin ? 'SUPER_ADMIN' : 'GURU';
    const role = await this.prisma.role.findUnique({ where: { code: targetRoleCode } });

    return this.prisma.user.create({
      data: {
        clerkId: clerkUserId,
        email: primaryEmail,
        fullName,
        avatarUrl: clerkUser.imageUrl,
        userRoles: role
          ? {
              create: {
                roleId: role.id,
              },
            }
          : undefined,
      },
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: { permission: true },
                },
              },
            },
          },
        },
      },
    });
  }
}
