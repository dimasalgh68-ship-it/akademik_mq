import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useApiClient } from '../services/api';

interface Semester {
  id: string;
  academicYearId: string;
  type: string;
  name: string;
  isActive: boolean;
  isLocked: boolean;
}

interface AcademicYear {
  id: string;
  name: string;
  semesters: Semester[];
}

interface Classroom {
  id: string;
  name: string;
  educationLevelId: string;
  educationLevel: { code: string };
  grade: { name: string };
}

interface Subject {
  id: string;
  name: string;
  kkm: string | number;
}

interface GradeRow {
  studentId: string;
  nis: string;
  fullName: string;
  finalScore: string | number | null;
  predicate: string | null;
}

interface GradeData {
  classroom: { id: string; name: string };
  subject: { id: string; name: string; kkm: number };
  students: GradeRow[];
}

function predicateOf(raw: string | undefined) {
  if (raw === undefined || raw.trim() === '') return '-';
  const score = Number(raw);
  if (Number.isNaN(score)) return '-';
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  return 'D';
}

export function GradesPage() {
  const api = useApiClient();
  const qc = useQueryClient();
  const [semesterId, setSemesterId] = useState('');
  const [classroomId, setClassroomId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [scores, setScores] = useState<Record<string, string>>({});

  const { data: years = [] } = useQuery({
    queryKey: ['academic-years'],
    queryFn: async () =>
      (await api.get<{ data: AcademicYear[] }>('/academic-years')).data.data,
  });

  const semesters = years.flatMap((year) =>
    year.semesters.map((semester) => ({ ...semester, yearName: year.name })),
  );
  const selectedSemester = semesters.find((semester) => semester.id === semesterId);

  useEffect(() => {
    if (!semesterId) {
      const active = semesters.find((semester) => semester.isActive);
      if (active) setSemesterId(active.id);
    }
  }, [semesterId, semesters]);

  const { data: classrooms = [] } = useQuery({
    queryKey: ['classrooms', selectedSemester?.academicYearId],
    queryFn: async () =>
      (
        await api.get<{ data: Classroom[] }>('/classrooms', {
          params: { academicYearId: selectedSemester!.academicYearId },
        })
      ).data.data,
    enabled: !!selectedSemester,
  });
  const selectedClassroom = classrooms.find((classroom) => classroom.id === classroomId);

  const { data: subjects = [] } = useQuery({
    queryKey: ['subjects', selectedClassroom?.educationLevelId],
    queryFn: async () =>
      (
        await api.get<{ data: Subject[] }>('/subjects', {
          params: { educationLevelId: selectedClassroom!.educationLevelId },
        })
      ).data.data,
    enabled: !!selectedClassroom,
  });

  const canLoadGrades = !!semesterId && !!classroomId && !!subjectId;
  const { data: gradeData, isFetching } = useQuery({
    queryKey: ['final-grades', semesterId, classroomId, subjectId],
    queryFn: async () =>
      (
        await api.get<{ data: GradeData }>('/final-grades', {
          params: { semesterId, classroomId, subjectId },
        })
      ).data.data,
    enabled: canLoadGrades,
  });

  useEffect(() => {
    if (!gradeData) return;
    setScores(
      Object.fromEntries(
        gradeData.students.map((student) => [
          student.studentId,
          student.finalScore === null ? '' : String(student.finalScore),
        ]),
      ),
    );
  }, [gradeData]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = (gradeData?.students ?? []).map((student) => {
        const raw = scores[student.studentId] ?? '';
        return {
          studentId: student.studentId,
          finalScore: raw.trim() === '' ? null : Number(raw),
        };
      });
      await api.put('/final-grades', { semesterId, subjectId, scores: payload });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['final-grades', semesterId, classroomId, subjectId] });
    },
  });

  const rows = gradeData?.students ?? [];
  const filled = rows.filter((student) => (scores[student.studentId] ?? '').trim() !== '');
  const average = filled.length
    ? (
        filled.reduce((sum, student) => sum + Number(scores[student.studentId]), 0) / filled.length
      ).toFixed(1)
    : '-';

  const selectClass = 'w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white';

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Input Nilai Raport</h2>
        <p className="text-xs text-slate-500">
          Masukkan nilai akhir setiap siswa per mata pelajaran. Nilai tersimpan otomatis menjadi
          nilai raport semester terpilih.
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Semester</label>
          <select
            value={semesterId}
            onChange={(e) => {
              setSemesterId(e.target.value);
              setClassroomId('');
              setSubjectId('');
            }}
            className={selectClass}
          >
            <option value="">Pilih Semester</option>
            {semesters.map((semester) => (
              <option key={semester.id} value={semester.id}>
                {semester.name}
                {semester.isActive ? ' (Aktif)' : ''}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Kelas</label>
          <select
            value={classroomId}
            onChange={(e) => {
              setClassroomId(e.target.value);
              setSubjectId('');
            }}
            disabled={!selectedSemester}
            className={selectClass}
          >
            <option value="">Pilih Kelas</option>
            {classrooms.map((classroom) => (
              <option key={classroom.id} value={classroom.id}>
                {classroom.name} — {classroom.grade.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Mata Pelajaran</label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            disabled={!selectedClassroom}
            className={selectClass}
          >
            <option value="">Pilih Mata Pelajaran</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!canLoadGrades ? (
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
          {semesters.length === 0
            ? 'Belum ada semester. Tambahkan tahun ajaran terlebih dahulu.'
            : classrooms.length === 0
              ? 'Belum ada kelas pada tahun ajaran ini. Tambahkan di menu Data Kelas.'
              : subjects.length === 0 && selectedClassroom
                ? 'Belum ada mata pelajaran untuk jenjang ini. Tambahkan di menu Mata Pelajaran.'
                : 'Pilih semester, kelas, dan mata pelajaran untuk mulai input nilai.'}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-slate-900">
                {gradeData?.classroom.name} — {gradeData?.subject.name}
              </div>
              <div className="text-xs text-slate-500">
                {filled.length} dari {rows.length} siswa terisi · Rata-rata {average} · KKM{' '}
                {gradeData?.subject.kkm ?? '-'}
              </div>
            </div>
            <button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending || rows.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saveMutation.isPending ? 'Menyimpan...' : 'Simpan Nilai'}
            </button>
          </div>

          {saveMutation.isError && (
            <div className="px-4 py-2 text-xs text-red-700 bg-red-50 border-b border-red-100">
              Gagal menyimpan. Pastikan semua nilai berupa angka 0–100.
            </div>
          )}
          {saveMutation.isSuccess && (
            <div className="px-4 py-2 text-xs text-emerald-700 bg-emerald-50 border-b border-emerald-100">
              Nilai berhasil disimpan.
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 w-12">No</th>
                  <th className="px-4 py-3">NIS</th>
                  <th className="px-4 py-3">Nama Siswa</th>
                  <th className="px-4 py-3 w-32">Nilai</th>
                  <th className="px-4 py-3 w-24">Predikat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isFetching && rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Memuat data...
                    </td>
                  </tr>
                ) : rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Belum ada siswa di kelas ini. Atur anggota kelas di menu Data Kelas.
                    </td>
                  </tr>
                ) : (
                  rows.map((student, index) => {
                    const raw = scores[student.studentId] ?? '';
                    const belowKkm =
                      raw.trim() !== '' &&
                      gradeData !== undefined &&
                      Number(raw) < gradeData.subject.kkm;
                    return (
                      <tr key={student.studentId} className="hover:bg-slate-50">
                        <td className="px-4 py-2 text-slate-500">{index + 1}</td>
                        <td className="px-4 py-2 font-mono text-xs">{student.nis}</td>
                        <td className="px-4 py-2 font-medium text-slate-900">{student.fullName}</td>
                        <td className="px-4 py-2">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            step={0.01}
                            value={raw}
                            onChange={(e) =>
                              setScores((current) => ({
                                ...current,
                                [student.studentId]: e.target.value,
                              }))
                            }
                            className={`w-24 px-3 py-1.5 border rounded-lg text-sm ${
                              belowKkm ? 'border-red-400 text-red-700' : 'border-slate-300'
                            }`}
                          />
                        </td>
                        <td className="px-4 py-2 font-semibold text-slate-700">
                          {predicateOf(raw)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
