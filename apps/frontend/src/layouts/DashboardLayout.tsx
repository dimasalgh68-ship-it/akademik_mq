import { UserButton } from '@clerk/react';
import { AuthUserProfile, RoleCode } from '@mq-akademik/shared-types';
import {
  BookOpen,
  Building2,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  Menu,
  School,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

interface DashboardLayoutProps {
  profile?: AuthUserProfile;
}

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Input Nilai', path: '/grades', icon: ClipboardList },
  { label: 'Data Guru', path: '/teachers', icon: Users },
  { label: 'Data Siswa', path: '/students', icon: GraduationCap },
  { label: 'Data Kelas', path: '/classrooms', icon: Building2 },
  { label: 'Mata Pelajaran', path: '/subjects', icon: BookOpen },
  { label: 'Pengaturan & Sekolah', path: '/settings', icon: School },
];

export function DashboardLayout({ profile }: DashboardLayoutProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryRole = profile?.roles?.[0] ?? RoleCode.GURU;

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-primary-dark text-white">
        <div className="h-16 flex items-center gap-3 px-6 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center font-bold text-sm">
            MQ
          </div>
          <div>
            <div className="font-semibold text-sm tracking-wide">MQ-Akademik</div>
            <div className="text-[11px] text-blue-200">SD & SMP Management</div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 text-xs text-blue-200">
          <div>Role Aktif:</div>
          <div className="mt-1 inline-block px-2 py-0.5 rounded bg-white/15 text-white font-semibold">
            {primaryRole}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 bg-primary-dark text-white flex flex-col">
            <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
              <span className="font-semibold">MQ-Akademik</span>
              <button onClick={() => setMobileOpen(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                      active ? 'bg-primary text-white' : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm md:text-base font-semibold text-slate-800">
              Sistem Informasi Akademik Sekolah MQ
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {profile && (
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-slate-800">{profile.fullName}</div>
                <div className="text-xs text-slate-500">{profile.email}</div>
              </div>
            )}
            <UserButton />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
