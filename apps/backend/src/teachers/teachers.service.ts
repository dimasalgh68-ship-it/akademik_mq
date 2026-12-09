import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(search?: string) {
    return this.prisma.teacher.findMany({
      where: {
        deletedAt: null,
        ...(search
          ? {
              OR: [
                { fullName: { contains: search, mode: 'insensitive' } },
                { nip: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { fullName: 'asc' },
    });
  }

  async create(dto: {
    nip?: string;
    nuptk?: string;
    fullName: string;
    gender: string;
    email?: string;
    phone?: string;
    employmentStatus?: string;
  }) {
    return this.prisma.teacher.create({ data: dto });
  }

  async update(
    id: string,
    dto: {
      nip?: string;
      nuptk?: string;
      fullName?: string;
      gender?: string;
      email?: string;
      phone?: string;
      employmentStatus?: string;
      isActive?: boolean;
    },
  ) {
    const existing = await this.prisma.teacher.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Guru tidak ditemukan');
    return this.prisma.teacher.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const existing = await this.prisma.teacher.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Guru tidak ditemukan');
    return this.prisma.teacher.update({
      where: { id },
      data: { deletedAt: new Date(), isActive: false },
    });
  }
}
