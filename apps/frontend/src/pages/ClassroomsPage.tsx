import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useApiClient } from '../services/api';

interface Classroom {
  id: string;
  name: string;
  capacity: number;
  academicYear: { id: string; name: string };
  educationLevel: { id: string; code: string; name: string };
  grade: { id: string; name: string };
  homeroomTeacher: { id: string; fullName: string } | null;
  _count: { classroomStudents: number };
}

interface EducationLevel {
  id: string;
  code: string;
  name: string;
  grades: { id: string; levelNumber: number; name: string }[];
}

export function ClassroomsPage() {
  const api = useApiClient();
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [academicYearId, setAcademicYearId] = useState('');
  const [educationLevelId, setEducationLevelId] = useState('');
  const [gradeId, setGradeId] = useState('');
  const [homeroomTeacherId, setHomeroomTeacherId] = useState('');

  const { data: classrooms = [], isLoading } = useQuery({
    queryKey: ['classrooms'],
    queryFn: async () => (await api.get<{ data: Classroom[] }>('/classrooms')).data.data,
  });

  const { data: years = [] } = useQuery({
    queryKey: ['academic-years'],
    queryFn: async () =>
      (await api.get<{ data: { id: string; name: string; isActive: boolean }[] }>('/academic-years')).data
        .data,
  });

  const { data: levels = [] } = useQuery({
    queryKey: ['education-levels'],
    queryFn: async () =>
      (await api.get<{ data: EducationLevel[] }>('/academic-years/education-levels')).data.data,
  });

  const { data: teachers = [] } = useQuery({
    queryKey: ['teachers'],
    queryFn: async () =>
      (await api.get<{ data: { id: string; fullName: string }[] }>('/teachers')).data.data,
  });

  const selectedLevel = levels.find((l) => l.id === educationLevelId);

  const createMutation = useMutation({
    mutationFn: async () => {
      await api.post('/classrooms', {
        name,
        academicYearId: academicYearId || years.find((y) => y.isActive)?.id || years[0]?.id,
        educationLevelId,
        gradeId,
        homeroomTeacherId: homeroomTeacherId || undefined,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['classrooms'] });
      qc.invalidateQueries({ queryKey: ['dashboard-summary'] });
      setShowForm(false);
      setName('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => api.delete(`/classrooms/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['classrooms'] });
      qc.invalidateQueries({ queryKey: ['dashboard-summary'] });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !educationLevelId || !gradeId) return;
    createMutation.mutate();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Data Kelas</h2>
          <p className="text-xs text-slate-500">Manajemen rombongan belajar & wali kelas</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark"
        >
          <Plus className="w-4 h-4" />
          Tambah Kelas
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Tahun Ajaran</label>
            <select
              value={academicYearId || years.find((y) => y.isActive)?.id || ''}
              onChange={(e) => setAcademicYearId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            >
              {years.map((y) => (
                <option key={y.id} value={y.id}>
                  {y.name} {y.isActive ? '(Aktif)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Jenjang *</label>
            <select
              required
              value={educationLevelId}
              onChange={(e) => {
                setEducationLevelId(e.target.value);
                setGradeId('');
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            >
              <option value="">Pilih Jenjang</option>
              {levels.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Tingkat *</label>
            <select
              required
              value={gradeId}
              onChange={(e) => setGradeId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            >
              <option value="">Pilih Tingkat</option>
              {selectedLevel?.grades.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Nama Kelas *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: 7A atau 1B"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Wali Kelas</label>
            <select
              value={homeroomTeacherId}
              onChange={(e) => setHomeroomTeacherId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            >
              <option value="">Belum ditentukan</option>
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.fullName}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark"
            >
              Simpan
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">Kelas</th>
              <th className="px-4 py-3">Jenjang / Tingkat</th>
              <th className="px-4 py-3">Tahun Ajaran</th>
              <th className="px-4 py-3">Wali Kelas</th>
              <th className="px-4 py-3">Siswa</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  Memuat data...
                </td>
              </tr>
            ) : classrooms.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  Belum ada data kelas.
                </td>
              </tr>
            ) : (
              classrooms.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">{c.name}</td>
                  <td className="px-4 py-3">
                    {c.educationLevel.code} — {c.grade.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{c.academicYear.name}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {c.homeroomTeacher?.fullName ?? '-'}
                  </td>
                  <td className="px-4 py-3">{c._count.classroomStudents}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => deleteMutation.mutate(c.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
