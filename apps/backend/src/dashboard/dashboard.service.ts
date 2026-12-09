import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary() {
    const [
      totalStudents,
      totalTeachers,
      totalClassrooms,
      totalSubjects,
      activeAcademicYear,
      activeSemester,
      schoolProfile,
    ] = await Promise.all([
      this.prisma.student.count({ where: { deletedAt: null, status: 'AKTIF' } }),
      this.prisma.teacher.count({ where: { deletedAt: null, isActive: true } }),
      this.prisma.classroom.count({ where: { deletedAt: null } }),
      this.prisma.subject.count({ where: { deletedAt: null, isActive: true } }),
      this.prisma.academicYear.findFirst({ where: { isActive: true } }),
      this.prisma.semester.findFirst({ where: { isActive: true } }),
      this.prisma.schoolProfile.findFirst(),
    ]);

    return {
      totalStudents,
      totalTeachers,
      totalClassrooms,
      totalSubjects,
      activeAcademicYear,
      activeSemester,
      schoolProfile,
    };
  }
}
