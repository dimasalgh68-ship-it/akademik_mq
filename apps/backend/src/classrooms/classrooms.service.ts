import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class ClassroomsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(academicYearId?: string) {
    return this.prisma.classroom.findMany({
      where: {
        deletedAt: null,
        ...(academicYearId ? { academicYearId } : {}),
      },
      include: {
        academicYear: true,
        educationLevel: true,
        grade: true,
        homeroomTeacher: true,
        _count: { select: { classroomStudents: true } },
      },
      orderBy: [{ grade: { levelNumber: 'asc' } }, { name: 'asc' }],
    });
  }

  async create(dto: {
    academicYearId: string;
    educationLevelId: string;
    gradeId: string;
    homeroomTeacherId?: string;
    name: string;
    capacity?: number;
  }) {
    return this.prisma.classroom.create({
      data: dto,
      include: {
        academicYear: true,
        educationLevel: true,
        grade: true,
        homeroomTeacher: true,
      },
    });
  }

  async assignStudent(classroomId: string, studentId: string) {
    const classroom = await this.prisma.classroom.findUnique({ where: { id: classroomId } });
    if (!classroom || classroom.deletedAt) throw new NotFoundException('Kelas tidak ditemukan');

    return this.prisma.classroomStudent.upsert({
      where: { classroomId_studentId: { classroomId, studentId } },
      update: { isActive: true },
      create: { classroomId, studentId },
    });
  }

  async removeStudent(classroomId: string, studentId: string) {
    const removed = await this.prisma.classroomStudent.deleteMany({
      where: { classroomId, studentId },
    });
    if (removed.count === 0) throw new NotFoundException('Siswa tidak terdaftar di kelas ini');
    return { removed: true };
  }

  async remove(id: string) {
    const existing = await this.prisma.classroom.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Kelas tidak ditemukan');
    return this.prisma.classroom.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
