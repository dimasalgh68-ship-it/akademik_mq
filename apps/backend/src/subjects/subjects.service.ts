import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class SubjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(educationLevelId?: string) {
    return this.prisma.subject.findMany({
      where: {
        deletedAt: null,
        ...(educationLevelId ? { educationLevelId } : {}),
      },
      include: { educationLevel: true, subjectGroup: true },
      orderBy: { name: 'asc' },
    });
  }

  async create(dto: { educationLevelId: string; code: string; name: string; kkm?: number }) {
    return this.prisma.subject.create({
      data: dto,
      include: { educationLevel: true },
    });
  }

  async update(id: string, dto: { name?: string; kkm?: number; isActive?: boolean }) {
    const existing = await this.prisma.subject.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Mata pelajaran tidak ditemukan');
    return this.prisma.subject.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const existing = await this.prisma.subject.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Mata pelajaran tidak ditemukan');
    return this.prisma.subject.update({
      where: { id },
      data: { deletedAt: new Date(), isActive: false },
    });
  }
}
