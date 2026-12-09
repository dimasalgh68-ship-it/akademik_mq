import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

function toPredicate(score: number) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  return 'D';
}

@Injectable()
export class FinalGradesService {
  constructor(private readonly prisma: PrismaService) {}

  async findByClass(semesterId?: string, classroomId?: string, subjectId?: string) {
    if (!semesterId || !classroomId || !subjectId) {
      throw new BadRequestException('semesterId, classroomId, dan subjectId wajib diisi');
    }

    const [classroom, subject] = await Promise.all([
      this.prisma.classroom.findFirst({ where: { id: classroomId, deletedAt: null } }),
      this.prisma.subject.findFirst({ where: { id: subjectId, deletedAt: null } }),
    ]);
    if (!classroom) throw new NotFoundException('Kelas tidak ditemukan');
    if (!subject) throw new NotFoundException('Mata pelajaran tidak ditemukan');

    const members = await this.prisma.classroomStudent.findMany({
      where: { classroomId, isActive: true },
      include: { student: { select: { id: true, nis: true, fullName: true } } },
    });
    const students = members
      .map((member) => member.student)
      .sort((a, b) => a.fullName.localeCompare(b.fullName));

    const grades = await this.prisma.studentFinalGrade.findMany({
      where: { semesterId, subjectId, studentId: { in: students.map((student) => student.id) } },
    });
    const gradeByStudent = new Map(grades.map((grade) => [grade.studentId, grade]));

    return {
      classroom: { id: classroom.id, name: classroom.name },
      subject: { id: subject.id, name: subject.name, kkm: Number(subject.kkm) },
      students: students.map((student) => ({
        studentId: student.id,
        nis: student.nis,
        fullName: student.fullName,
        finalScore: gradeByStudent.get(student.id)?.finalScore ?? null,
        predicate: gradeByStudent.get(student.id)?.predicate ?? null,
      })),
    };
  }

  async save(dto: {
    semesterId: string;
    subjectId: string;
    scores: { studentId: string; finalScore?: number | null }[];
  }) {
    const [semester, subject] = await Promise.all([
      this.prisma.semester.findUnique({ where: { id: dto.semesterId } }),
      this.prisma.subject.findFirst({ where: { id: dto.subjectId, deletedAt: null } }),
    ]);
    if (!semester) throw new NotFoundException('Semester tidak ditemukan');
    if (!subject) throw new NotFoundException('Mata pelajaran tidak ditemukan');

    const filled = dto.scores.filter((score) => score.finalScore !== null && score.finalScore !== undefined);
    const cleared = dto.scores.filter((score) => score.finalScore === null);

    await this.prisma.$transaction([
      ...cleared.map((score) =>
        this.prisma.studentFinalGrade.deleteMany({
          where: {
            semesterId: dto.semesterId,
            subjectId: dto.subjectId,
            studentId: score.studentId,
          },
        }),
      ),
      ...filled.map((score) => {
        const value = score.finalScore as number;
        return this.prisma.studentFinalGrade.upsert({
          where: {
            semesterId_studentId_subjectId: {
              semesterId: dto.semesterId,
              studentId: score.studentId,
              subjectId: dto.subjectId,
            },
          },
          update: { finalScore: value, predicate: toPredicate(value) },
          create: {
            semesterId: dto.semesterId,
            studentId: score.studentId,
            subjectId: dto.subjectId,
            finalScore: value,
            predicate: toPredicate(value),
          },
        });
      }),
    ]);

    return { saved: filled.length, cleared: cleared.length };
  }
}
