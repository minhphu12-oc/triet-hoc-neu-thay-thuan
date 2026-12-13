import React, { useState } from 'react';
import { NavTab } from '../types/study';
import {
  LayoutDashboard,
  BookOpenCheck,
  Sparkles,
  Timer,
  BookmarkX,
  Library,
  FileText,
  Sun,
  Moon,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';

interface Props {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  mistakeCount: number;
  totalQuestionsCount: number;
  totalEssaysCount: number;
  children: React.ReactNode;
}

export const Layout: React.FC<Props> = ({
  activeTab,
  onSelectTab,
  darkMode,
  onToggleDarkMode,
  mistakeCount,
  totalQuestionsCount,
  totalEssaysCount,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    badge?: string | number;
    badgeTone?: 'default' | 'rose' | 'teal';
  }[] = [
    {
      id: 'dashboard',
      label: 'Tổng quan',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'notebook',
      label: 'Vở Triết Thần Thánh',
      icon: <Sparkles className="w-4 h-4" />,
      badge: '12 bài',
      badgeTone: 'teal',
    },
    {
      id: 'practice',
      label: 'Ôn tập Quiz',
      icon: <BookOpenCheck className="w-4 h-4" />,
    },
    {
      id: 'exam',
      label: 'Luyện Bộ Đề NEU',
      icon: <Timer className="w-4 h-4" />,
      badge: '80c/50p',
    },
    {
      id: 'mistakes',
      label: 'Sổ tay Câu sai',
      icon: <BookmarkX className="w-4 h-4" />,
      badge: mistakeCount > 0 ? mistakeCount : undefined,
      badgeTone: 'rose',
    },
    {
      id: 'bank',
      label: 'Ngân hàng Trắc nghiệm',
      icon: <Library className="w-4 h-4" />,
      badge: totalQuestionsCount,
    },
    {
      id: 'essays',
      label: 'Ngân hàng Tự luận',
      icon: <FileText className="w-4 h-4" />,
      badge: `${totalEssaysCount} đề`,
    },
  ];

  const handleNav = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderNavList = () => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNav(item.id)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              {item.icon}
              <span className="truncate">{item.label}</span>
            </span>
            {item.badge !== undefined && (
              <span
                className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : item.badgeTone === 'rose'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                    : item.badgeTone === 'teal'
                    ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 xl:w-72 shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 sticky top-0 h-screen">
        <div className="p-5 border-b border-slate-200/70 dark:border-slate-800/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white truncate">
                Triết Học NEU • LLNL1105
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                TS. Nguyễn Văn Thuân
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5">{renderNavList()}</div>

        <div className="p-4 border-t border-slate-200/70 dark:border-slate-800/70 space-y-3">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-700/60">
            <div className="font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
              Chuẩn thi máy NEU
            </div>
            <div>80 câu / 50 phút (~37.5 giây/câu). Nắm chắc từ khóa & hiểu bản chất.</div>
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span>Giao diện {darkMode ? 'Ban đêm' : 'Ban ngày'}</span>
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
              Triết Học NEU
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              TS. Nguyễn Văn Thuân
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Đổi chế độ sáng tối"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Mở menu"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 w-72 max-w-[82vw] bg-white dark:bg-slate-900 h-full p-4 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
                <span className="font-bold text-sm">Danh mục học tập</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderNavList()}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800">
              Học phần Triết học Mác - Lênin (LLNL1105) • Đại học Kinh tế Quốc dân
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">{children}</div>
      </main>
    </div>
  );
};
