import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FormEvent, useEffect, useState } from 'react';
import { useApiClient } from '../services/api';

interface SchoolProfile {
  id: string;
  name: string;
  npsn: string | null;
  address: string | null;
  city: string | null;
  phone: string | null;
  email: string | null;
  principalName: string | null;
}

interface AcademicYear {
  id: string;
  name: string;
  isActive: boolean;
  semesters: { id: string; name: string; type: string; isActive: boolean }[];
}

export function SchoolSettingsPage() {
  const api = useApiClient();
  const qc = useQueryClient();

  const { data: school } = useQuery({
    queryKey: ['school-profile'],
    queryFn: async () => (await api.get<{ data: SchoolProfile }>('/school-profile')).data.data,
  });

  const { data: years = [] } = useQuery({
    queryKey: ['academic-years'],
    queryFn: async () => (await api.get<{ data: AcademicYear[] }>('/academic-years')).data.data,
  });

  const [name, setName] = useState('');
  const [npsn, setNpsn] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [principalName, setPrincipalName] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (school) {
      setName(school.name ?? '');
      setNpsn(school.npsn ?? '');
      setAddress(school.address ?? '');
      setCity(school.city ?? '');
      setPrincipalName(school.principalName ?? '');
    }
  }, [school]);

  const updateSchool = useMutation({
    mutationFn: async () => {
      await api.put('/school-profile', { name, npsn, address, city, principalName });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['school-profile'] });
      qc.invalidateQueries({ queryKey: ['dashboard-summary'] });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    },
  });

  const activateSemester = useMutation({
    mutationFn: async (semesterId: string) => {
      await api.patch(`/academic-years/semesters/${semesterId}/activate`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['academic-years'] });
      qc.invalidateQueries({ queryKey: ['dashboard-summary'] });
    },
  });

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateSchool.mutate();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Profil Sekolah</h2>
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Nama Sekolah</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">NPSN</label>
            <input
              value={npsn}
              onChange={(e) => setNpsn(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Kepala Sekolah</label>
            <input
              value={principalName}
              onChange={(e) => setPrincipalName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Kota / Kabupaten</label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1">Alamat</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
          <div className="md:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={updateSchool.isPending}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark"
            >
              {updateSchool.isPending ? 'Menyimpan...' : 'Simpan Profil Sekolah'}
            </button>
            {savedNotice && (
              <span className="text-xs text-emerald-600 font-medium">Profil berhasil disimpan.</span>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Tahun Ajaran & Semester Aktif</h2>
        <div className="space-y-3">
          {years.map((y) => (
            <div key={y.id} className="p-4 rounded-lg border border-slate-200">
              <div className="font-semibold text-slate-900 mb-2">Tahun Ajaran {y.name}</div>
              <div className="flex flex-wrap gap-2">
                {y.semesters.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => activateSemester.mutate(s.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                      s.isActive
                        ? 'bg-primary text-white border-primary'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {s.name} {s.isActive ? '(Aktif)' : '— Aktifkan'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
