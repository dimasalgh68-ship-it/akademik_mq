import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class StudentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(search?: string) {
    return this.prisma.student.findMany({
      where: {
        deletedAt: null,
        ...(search
          ? {
              OR: [
                { fullName: { contains: search, mode: 'insensitive' } },
                { nis: { contains: search, mode: 'insensitive' } },
                { nisn: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      include: {
        classroomStudents: {
          where: { isActive: true },
          include: { classroom: true },
        },
      },
      orderBy: { fullName: 'asc' },
    });
  }

  async create(dto: {
    nis: string;
    nisn?: string;
    fullName: string;
    gender: string;
    birthPlace?: string;
    address?: string;
    phone?: string;
    status?: string;
  }) {
    return this.prisma.student.create({ data: dto });
  }

  async update(
    id: string,
    dto: {
      nis?: string;
      nisn?: string;
      fullName?: string;
      gender?: string;
      birthPlace?: string;
      address?: string;
      phone?: string;
      status?: string;
    },
  ) {
    const existing = await this.prisma.student.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Siswa tidak ditemukan');
    return this.prisma.student.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const existing = await this.prisma.student.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Siswa tidak ditemukan');
    return this.prisma.student.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'KELUAR' },
    });
  }
}
