import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class SchoolProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile() {
    const profile = await this.prisma.schoolProfile.findFirst();
    if (profile) return profile;
    return this.prisma.schoolProfile.create({
      data: { name: 'Sekolah MQ' },
    });
  }

  async updateProfile(data: {
    name?: string;
    npsn?: string;
    nss?: string;
    address?: string;
    city?: string;
    province?: string;
    phone?: string;
    email?: string;
    website?: string;
    principalName?: string;
    principalNip?: string;
  }) {
    const existing = await this.getProfile();
    return this.prisma.schoolProfile.update({
      where: { id: existing.id },
      data,
    });
  }
}
