import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/layout/Navbar';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { OfflineBanner } from '../components/pwa/OfflineBanner';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const { data: notifData } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => (await apiClient.get('/notifications')).data.data,
    enabled: Boolean(user),
    staleTime: 15000,
  });

  const unreadCount = notifData?.unreadCount ?? 0;
  const showBack = location.pathname !== '/';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <OfflineBanner />
      <Navbar unreadCount={unreadCount} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 pb-24 md:pb-10">
        {showBack && (
          <div className="mb-4">
            <button
              type="button"
              onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
          </div>
        )}
        {children}
      </main>
      {user?.role === 'STUDENT' && <MobileBottomNav />}
    </div>
  );
}
