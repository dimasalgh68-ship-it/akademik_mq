import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class AcademicYearsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.academicYear.findMany({
      include: { semesters: { orderBy: { type: 'asc' } } },
      orderBy: { name: 'desc' },
    });
  }

  async findEducationLevels() {
    return this.prisma.educationLevel.findMany({
      include: { grades: { orderBy: { levelNumber: 'asc' } } },
      orderBy: { code: 'asc' },
    });
  }

  async create(dto: { name: string; startDate: string; endDate: string; isActive?: boolean }) {
    return this.prisma.$transaction(async (tx) => {
      if (dto.isActive) {
        await tx.academicYear.updateMany({ data: { isActive: false } });
      }
      const year = await tx.academicYear.create({
        data: {
          name: dto.name,
          startDate: new Date(dto.startDate),
          endDate: new Date(dto.endDate),
          isActive: dto.isActive ?? false,
          semesters: {
            create: [
              {
                type: 'GANJIL',
                name: `Semester Ganjil ${dto.name}`,
                startDate: new Date(dto.startDate),
                endDate: new Date(dto.endDate),
                isActive: dto.isActive ?? false,
              },
              {
                type: 'GENAP',
                name: `Semester Genap ${dto.name}`,
                startDate: new Date(dto.startDate),
                endDate: new Date(dto.endDate),
                isActive: false,
              },
            ],
          },
        },
        include: { semesters: true },
      });
      return year;
    });
  }

  async activateSemester(semesterId: string) {
    const semester = await this.prisma.semester.findUnique({ where: { id: semesterId } });
    if (!semester) throw new NotFoundException('Semester tidak ditemukan');

    return this.prisma.$transaction(async (tx) => {
      await tx.academicYear.updateMany({ data: { isActive: false } });
      await tx.academicYear.update({
        where: { id: semester.academicYearId },
        data: { isActive: true },
      });
      await tx.semester.updateMany({ data: { isActive: false } });
      return tx.semester.update({
        where: { id: semesterId },
        data: { isActive: true },
      });
    });
  }
}
