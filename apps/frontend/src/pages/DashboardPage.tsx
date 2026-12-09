import { useQuery } from '@tanstack/react-query';
import { BookOpen, Building2, CalendarCheck, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApiClient } from '../services/api';

interface DashboardSummary {
  totalStudents: number;
  totalTeachers: number;
  totalClassrooms: number;
  totalSubjects: number;
  activeAcademicYear: { id: string; name: string } | null;
  activeSemester: { id: string; name: string; type: string } | null;
  schoolProfile: { name: string; npsn?: string; city?: string } | null;
}

export function DashboardPage() {
  const api = useApiClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const res = await api.get<{ data: DashboardSummary }>('/dashboard/summary');
      return res.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-xl bg-white border border-slate-200 animate-pulse p-5" />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
        Gagal memuat ringkasan dashboard. Pastikan API backend aktif dan terhubung ke Neon Postgres.
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Siswa Aktif',
      value: data.totalStudents,
      icon: GraduationCap,
      color: 'bg-blue-50 text-primary',
      to: '/students',
    },
    {
      title: 'Total Guru Aktif',
      value: data.totalTeachers,
      icon: Users,
      color: 'bg-emerald-50 text-emerald-600',
      to: '/teachers',
    },
    {
      title: 'Jumlah Kelas',
      value: data.totalClassrooms,
      icon: Building2,
      color: 'bg-amber-50 text-amber-600',
      to: '/classrooms',
    },
    {
      title: 'Mata Pelajaran',
      value: data.totalSubjects,
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600',
      to: '/subjects',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {data.schoolProfile?.name ?? 'Sekolah MQ'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Digitalisasi Akademik, Integrasi Penilaian, dan Pelaporan Hasil Belajar (SD & SMP)
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-light text-primary-dark text-sm font-medium">
          <CalendarCheck className="w-4 h-4" />
          <span>
            {data.activeSemester?.name ??
              data.activeAcademicYear?.name ??
              'Tahun Ajaran Belum Aktif'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">{card.title}</span>
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-900 mt-3">{card.value}</div>
            </Link>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-800 mb-2">Status Implementasi Tahap 1</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Fondasi sistem (Clerk Auth, RBAC Neon Postgres, Master Data Guru, Siswa, Kelas, Mata
          Pelajaran, Tahun Ajaran & Profil Sekolah) siap digunakan. Tahap berikutnya adalah modul
          Penugasan Mengajar, Input Nilai, dan Penerbitan Rapor PDF.
        </p>
      </div>
    </div>
  );
}
