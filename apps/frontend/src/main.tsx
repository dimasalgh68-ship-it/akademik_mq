import { ClerkProvider } from '@clerk/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// shortcut: alias vercel.app ini terdaftar di instance Clerk lain (email-only), jadi login di sini selalu gagal.
// Alihkan ke domain utama; hapus kalau alias tersebut dilepas dari project Clerk lain.
if (window.location.hostname === 'akademikmq.vercel.app') {
  window.location.replace(
    `https://linksini.biz.id${window.location.pathname}${window.location.search}`,
  );
}

if (!publishableKey) {
  document.getElementById('root')!.textContent =
    'Konfigurasi tidak lengkap: VITE_CLERK_PUBLISHABLE_KEY belum diisi saat build.';
  throw new Error('VITE_CLERK_PUBLISHABLE_KEY belum diisi di environment variables');
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider publishableKey={publishableKey}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </ClerkProvider>
  </StrictMode>,
);
