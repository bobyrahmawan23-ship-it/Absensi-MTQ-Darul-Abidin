import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen, Users, DollarSign, Award, BarChart3, CheckSquare,
  Moon, Sun, Wifi, WifiOff, Bell, Lock, Cloud, CloudOff, RefreshCw, LogOut, ChevronDown, UserCheck
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openLoginModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, openLoginModal }) => {
  const {
    currentUser, logout, isDarkMode, toggleDarkMode,
    isOffline, toggleOffline, notifications, markNotificationRead, clearNotifications,
    syncCloudNow, isSyncing, lastSyncedAt, switchAccount, accounts
  } = useApp();

  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.dibaca);

  const getRoleBadge = (role?: string) => {
    switch (role) {
      case 'musyrif':
        return <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200 text-xs px-2 py-0.5 rounded-full font-semibold">Musyrif/ah</span>;
      case 'bendahara':
        return <span className="bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200 text-xs px-2 py-0.5 rounded-full font-semibold">Bendahara</span>;
      case 'koordinator':
        return <span className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200 text-xs px-2 py-0.5 rounded-full font-semibold">Koordinator</span>;
      case 'admin':
        return <span className="bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200 text-xs px-2 py-0.5 rounded-full font-semibold">Admin</span>;
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'absensi', label: 'Absensi', icon: UserCheck },
    { id: 'rekap', label: 'Rekap & Kualifikasi', icon: CheckSquare },
    { id: 'laporan', label: 'Laporan Capaian', icon: BookOpen },
    { id: 'bendahara', label: 'Bendahara', icon: DollarSign, badge: 'Bendahara' },
    { id: 'koordinator', label: 'Koordinator', icon: Users, badge: 'Koordinator' },
    { id: 'guru-bermutu', label: 'Guru Bermutu', icon: Award },
    { id: 'kelola', label: 'Kelola Halaqoh', icon: Users },
    { id: 'analytics', label: 'Analitik Class', icon: BarChart3 },
    { id: 'kolaborasi', label: 'Tugas Tim', icon: CheckSquare },
    { id: 'cloud', label: 'Cloud & Backup', icon: Cloud }
  ];

  return (
    <header className="sticky top-0 z-40 bg-emerald-800 text-white shadow-md">
      {/* Top Banner Bar */}
      <div className="bg-emerald-900 text-white px-4 sm:px-8 py-2 text-xs flex flex-wrap justify-between items-center border-b border-emerald-700/60">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-700/80">
            <div className={`w-2 h-2 rounded-full ${isOffline ? 'bg-amber-400' : 'bg-green-400 animate-pulse'}`}></div>
            <span className="text-emerald-100 font-medium">
              {isOffline ? 'Mode Luring (Offline Cache)' : 'Secure Cloud Sync Active'}
            </span>
          </div>
          <span className="hidden md:inline-block text-emerald-200 text-xs border-l border-emerald-700/80 pl-3">
            Sistem Absensi, Capaian Santri & Kualitas Guru
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Offline indicator toggle */}
          <button
            onClick={toggleOffline}
            className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition ${
              isOffline ? 'bg-amber-500/20 text-amber-200 border-amber-400/40' : 'bg-emerald-800/80 text-emerald-100 border-emerald-600 hover:bg-emerald-700'
            }`}
            title="Klik untuk mensimulasikan mode luring/daring"
          >
            {isOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-300" /> : <Wifi className="w-3.5 h-3.5 text-green-300" />}
            <span className="hidden sm:inline">{isOffline ? 'Offline' : 'Online'}</span>
          </button>

          {/* Cloud Sync Status */}
          <button
            onClick={syncCloudNow}
            disabled={isSyncing || isOffline}
            className="flex items-center gap-1.5 text-xs text-emerald-100 hover:text-white transition disabled:opacity-50"
            title={`Sikronisasi Awan Terakhir: ${lastSyncedAt}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-amber-300' : ''}`} />
            <span className="hidden lg:inline">{isSyncing ? 'Menyingkronkan...' : `Sync: ${lastSyncedAt}`}</span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleDarkMode}
            className="p-1 rounded-full text-emerald-100 hover:text-white hover:bg-emerald-700/50 transition"
            title={isDarkMode ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          {/* Geometric Diamond Emblem */}
          <div className="bg-white p-2 rounded-lg shadow-sm">
            <div className="w-6 h-6 bg-emerald-800 rounded-xs rotate-45 flex items-center justify-center text-[10px] font-extrabold text-white">
              <span className="-rotate-45">DA</span>
            </div>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight uppercase text-white leading-none">
              MTQ Darul Abidin
            </h1>
            <p className="text-[11px] text-emerald-200 mt-1 hidden sm:block">
              Manajemen Presensi & Capaian Santri Real-time
            </p>
          </div>
        </div>

        {/* User Profile & Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Notifications Drawer Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="p-2 rounded-lg bg-emerald-900/60 border border-emerald-700 text-emerald-100 hover:bg-emerald-900 transition relative"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifs.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-slate-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotifs.length}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-emerald-600 rounded-full"></div>
                    Pemberitahuan Otomatis
                  </h3>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="text-xs text-slate-400 hover:text-rose-500 transition"
                    >
                      Bersihkan
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto my-2 divide-y divide-slate-100 dark:divide-slate-700/50">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6">Tidak ada pemberitahuan baru</p>
                  ) : (
                    notifications.slice(0, 8).map(notif => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`py-2.5 px-2 cursor-pointer transition rounded-lg ${
                          !notif.dibaca ? 'bg-emerald-50 dark:bg-emerald-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{notif.judul}</span>
                          <span className="text-[10px] text-slate-400">{notif.waktu}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">{notif.pesan}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Account Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 pl-3 sm:pl-4 border-l border-emerald-700/80"
              >
                <div className="text-right hidden md:block">
                  <p className="text-xs font-bold leading-none text-white">{currentUser.name}</p>
                  <p className="text-[10px] opacity-70 mt-0.5 capitalize">{currentUser.role}</p>
                </div>
                <div className="w-9 h-9 bg-slate-100 rounded-full border-2 border-emerald-400 flex items-center justify-center text-emerald-900 font-extrabold text-sm shadow-xs">
                  {currentUser.avatar || 'AD'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-emerald-300" />
              </button>

              {/* Profile Menu Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-3 z-50">
                  <div className="p-2 border-b border-slate-100 dark:border-slate-700 mb-2">
                    <p className="text-xs text-slate-400">Pengguna Aktif:</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 text-sm">{currentUser.name}</p>
                    <div className="mt-1">{getRoleBadge(currentUser.role)}</div>
                  </div>

                  <p className="text-[11px] font-semibold text-slate-400 px-2 py-1">Ganti Akun Pengguna:</p>
                  <div className="space-y-1 mb-2">
                    {accounts.map(acc => (
                      <button
                        key={acc.id}
                        onClick={() => {
                          switchAccount(acc);
                          setShowProfileMenu(false);
                        }}
                        className={`w-full text-left px-2 py-1.5 text-xs rounded-lg flex items-center justify-between transition ${
                          currentUser.id === acc.id ? 'bg-emerald-100 text-emerald-900 font-bold dark:bg-emerald-900 dark:text-emerald-100' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span>{acc.avatar}</span>
                          <span>{acc.name}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 capitalize">{acc.role}</span>
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-700 pt-2 space-y-1">
                    <button
                      onClick={() => {
                        openLoginModal();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-2 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg flex items-center gap-2"
                    >
                      <Lock className="w-3.5 h-3.5 text-emerald-600" />
                      Atur Ulang PIN / Kunci 2FA
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-2 py-1.5 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg flex items-center gap-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Keluar (Logout)
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={openLoginModal}
              className="bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-lg transition shadow-xs flex items-center gap-1.5"
            >
              <Lock className="w-4 h-4" />
              Masuk PIN / Password
            </button>
          )}
        </div>
      </div>

      {/* Geometric Nav Navigation Tabs Bar */}
      <div className="bg-white dark:bg-slate-900 border-t border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700 shadow-xs'
                    : 'bg-transparent text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <div className={`w-2 h-2 rounded-xs rotate-45 transition-colors ${isActive ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-600'}`} />
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
