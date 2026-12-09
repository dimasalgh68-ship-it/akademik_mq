import { createClerkClient } from '@clerk/backend';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding MQ-Akademik database...');

  // 1. Roles (PRD BAB 3)
  const roles = [
    { code: 'SUPER_ADMIN', name: 'Super Administrator', description: 'Akses penuh seluruh sistem', isSystem: true },
    { code: 'OPERATOR', name: 'Administrator / Operator Sekolah', description: 'Mengelola master data akademik', isSystem: true },
    { code: 'KEPALA_SEKOLAH', name: 'Kepala Sekolah', description: 'Monitoring akademik dan pengesahan rapor', isSystem: true },
    { code: 'GURU', name: 'Guru Mata Pelajaran', description: 'Input nilai dan deskripsi capaian', isSystem: true },
    { code: 'WALI_KELAS', name: 'Wali Kelas', description: 'Review rapor dan catatan wali kelas', isSystem: true },
    { code: 'SISWA', name: 'Siswa', description: 'Melihat nilai dan rapor pribadi', isSystem: true },
    { code: 'ORANG_TUA', name: 'Orang Tua / Wali Murid', description: 'Melihat rapor anak', isSystem: true },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: { name: role.name, description: role.description },
      create: role,
    });
  }

  // 2. Permissions
  const permissions = [
    { code: 'dashboard:view', module: 'dashboard', action: 'view', description: 'Melihat dashboard' },
    { code: 'school:manage', module: 'school', action: 'manage', description: 'Mengelola profil sekolah' },
    { code: 'users:manage', module: 'users', action: 'manage', description: 'Mengelola pengguna dan role' },
    { code: 'teachers:read', module: 'teachers', action: 'read', description: 'Melihat data guru' },
    { code: 'teachers:write', module: 'teachers', action: 'write', description: 'Mengelola data guru' },
    { code: 'students:read', module: 'students', action: 'read', description: 'Melihat data siswa' },
    { code: 'students:write', module: 'students', action: 'write', description: 'Mengelola data siswa' },
    { code: 'classrooms:read', module: 'classrooms', action: 'read', description: 'Melihat data kelas' },
    { code: 'classrooms:write', module: 'classrooms', action: 'write', description: 'Mengelola data kelas' },
    { code: 'subjects:read', module: 'subjects', action: 'read', description: 'Melihat mata pelajaran' },
    { code: 'subjects:write', module: 'subjects', action: 'write', description: 'Mengelola mata pelajaran' },
    { code: 'academic-years:read', module: 'academic-years', action: 'read', description: 'Melihat tahun ajaran' },
    { code: 'academic-years:write', module: 'academic-years', action: 'write', description: 'Mengelola tahun ajaran' },
    { code: 'assessments:write', module: 'assessments', action: 'write', description: 'Input & kelola nilai' },
    { code: 'report-cards:review', module: 'report-cards', action: 'review', description: 'Review rapor wali kelas' },
    { code: 'report-cards:approve', module: 'report-cards', action: 'approve', description: 'Pengesahan rapor kepala sekolah' },
  ];

  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      update: { module: perm.module, action: perm.action, description: perm.description },
      create: perm,
    });
  }

  // 3. Education Levels & Grades (SD 1-6, SMP 7-9)
  const sd = await prisma.educationLevel.upsert({
    where: { code: 'SD' },
    update: { name: 'Sekolah Dasar (SD)' },
    create: { code: 'SD', name: 'Sekolah Dasar (SD)' },
  });

  const smp = await prisma.educationLevel.upsert({
    where: { code: 'SMP' },
    update: { name: 'Sekolah Menengah Pertama (SMP)' },
    create: { code: 'SMP', name: 'Sekolah Menengah Pertama (SMP)' },
  });

  for (let i = 1; i <= 6; i++) {
    await prisma.grade.upsert({
      where: { educationLevelId_levelNumber: { educationLevelId: sd.id, levelNumber: i } },
      update: { name: `Kelas ${i}` },
      create: { educationLevelId: sd.id, levelNumber: i, name: `Kelas ${i}` },
    });
  }

  for (let i = 7; i <= 9; i++) {
    await prisma.grade.upsert({
      where: { educationLevelId_levelNumber: { educationLevelId: smp.id, levelNumber: i } },
      update: { name: `Kelas ${i}` },
      create: { educationLevelId: smp.id, levelNumber: i, name: `Kelas ${i}` },
    });
  }

  // 4. Default School Profile (configurable by Admin)
  const existingSchool = await prisma.schoolProfile.findFirst();
  if (!existingSchool) {
    await prisma.schoolProfile.create({
      data: {
        name: 'Sekolah MQ (Konfigurasi Awal)',
        email: 'akademik@sekolahmq.sch.id',
        city: 'Indonesia',
      },
    });
  }

  // 5. Default Academic Year & Semesters
  const year = await prisma.academicYear.upsert({
    where: { name: '2026/2027' },
    update: {},
    create: {
      name: '2026/2027',
      startDate: new Date('2026-07-13'),
      endDate: new Date('2027-06-25'),
      isActive: true,
    },
  });

  await prisma.semester.upsert({
    where: { academicYearId_type: { academicYearId: year.id, type: 'GANJIL' } },
    update: {},
    create: {
      academicYearId: year.id,
      type: 'GANJIL',
      name: 'Semester Ganjil 2026/2027',
      startDate: new Date('2026-07-13'),
      endDate: new Date('2026-12-18'),
      isActive: true,
    },
  });

  await prisma.semester.upsert({
    where: { academicYearId_type: { academicYearId: year.id, type: 'GENAP' } },
    update: {},
    create: {
      academicYearId: year.id,
      type: 'GENAP',
      name: 'Semester Genap 2026/2027',
      startDate: new Date('2027-01-04'),
      endDate: new Date('2027-06-25'),
      isActive: false,
    },
  });

  // 6. Assessment Components
  const components = [
    { code: 'TUGAS', name: 'Tugas / Latihan', description: 'Penilaian tugas harian' },
    { code: 'UH', name: 'Ulangan Harian', description: 'Penilaian sumatif lingkup materi' },
    { code: 'PTS', name: 'Penilaian Tengah Semester', description: 'Ujian tengah semester' },
    { code: 'PAS', name: 'Penilaian Akhir Semester', description: 'Ujian akhir semester' },
  ];

  for (const comp of components) {
    await prisma.assessmentComponent.upsert({
      where: { code: comp.code },
      update: { name: comp.name, description: comp.description },
      create: comp,
    });
  }

  // 7. Initial admin login (Clerk username + password)
  const adminUsername = process.env.SEED_ADMIN_USERNAME;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const clerkSecretKey = process.env.CLERK_SECRET_KEY;

  if (!adminUsername || !adminPassword || !clerkSecretKey) {
    console.log('Skip admin seed: set SEED_ADMIN_USERNAME, SEED_ADMIN_PASSWORD, CLERK_SECRET_KEY.');
  } else {
    const clerk = createClerkClient({ secretKey: clerkSecretKey });
    const existingClerkUser = (await clerk.users.getUserList({ username: [adminUsername] })).data[0];
    const clerkUser =
      existingClerkUser ??
      (await clerk.users.createUser({
        username: adminUsername,
        password: adminPassword,
        skipPasswordChecks: true,
        firstName: 'Admin',
        lastName: 'MQ',
      }));

    const superAdminRole = await prisma.role.findUnique({ where: { code: 'SUPER_ADMIN' } });
    await prisma.user.upsert({
      where: { clerkId: clerkUser.id },
      update: { isActive: true },
      create: {
        clerkId: clerkUser.id,
        email: `${clerkUser.id}@clerk.local`,
        fullName: 'Admin MQ',
        userRoles: superAdminRole ? { create: { roleId: superAdminRole.id } } : undefined,
      },
    });

    console.log(`Admin siap: username "${adminUsername}" (role SUPER_ADMIN)`);
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
