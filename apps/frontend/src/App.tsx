import { ClerkLoaded, ClerkLoading, Show, SignIn } from '@clerk/react';
import { AuthUserProfile } from '@mq-akademik/shared-types';
import { useQuery } from '@tanstack/react-query';
import { Component, ReactNode } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ClassroomsPage } from './pages/ClassroomsPage';
import { DashboardPage } from './pages/DashboardPage';
import { GradesPage } from './pages/GradesPage';
import { SchoolSettingsPage } from './pages/SchoolSettingsPage';
import { StudentsPage } from './pages/StudentsPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { TeachersPage } from './pages/TeachersPage';
import { useApiClient } from './services/api';

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
          <div className="max-w-md w-full bg-white rounded-xl border border-red-200 p-6 space-y-2">
            <h1 className="text-lg font-bold text-red-700">Terjadi Kesalahan Aplikasi</h1>
            <p className="text-sm text-slate-600">{this.state.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AuthenticatedApp() {
  const api = useApiClient();

  const { data: profile } = useQuery({
    queryKey: ['auth-me'],
    queryFn: async () => (await api.get<{ data: AuthUserProfile }>('/auth/me')).data.data,
  });

  return (
    <Routes>
      <Route element={<DashboardLayout profile={profile} />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/grades" element={<GradesPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/classrooms" element={<ClassroomsPage />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/settings" element={<SchoolSettingsPage />} />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <ClerkLoading>
          <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center space-y-2">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm text-slate-600">Memuat sistem autentikasi...</p>
            </div>
          </div>
        </ClerkLoading>
        <ClerkLoaded>
          <Show when="signed-in">
            <AuthenticatedApp />
          </Show>
          <Show when="signed-out">
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-primary-dark">MQ-Akademik</h1>
                <p className="text-sm text-slate-500">School Academic Management System</p>
              </div>
              <SignIn />
            </div>
          </Show>
        </ClerkLoaded>
      </BrowserRouter>
    </AppErrorBoundary>
  );
}

export default App;
