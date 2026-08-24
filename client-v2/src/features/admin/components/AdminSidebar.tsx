import {
  LayoutDashboard,
  Users,
  History,
  Building2,
  GraduationCap,
  Layers3,
  BookOpen,
  Library,
  FileText,
  MessageSquare,
  Flag,
  Settings,
  ShieldCheck,
  X,
  ChevronLeft,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

interface AdminSidebarProps {
  open?: boolean;
  onClose?: () => void;
}

interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
  end?: boolean;
}

interface NavigationSection {
  title: string;
  items: NavigationItem[];
}

const navigation: NavigationSection[] = [
  {
    title: "الرئيسية",
    items: [
      {
        label: "لوحة التحكم",
        path: "/admin",
        icon: LayoutDashboard,
        end: true,
      },
    ],
  },

  {
    title: "المستخدمون",
    items: [
      {
        label: "المستخدمون",
        path: "/admin/users",
        icon: Users,
      },
      {
        label: "سجل الأدوار",
        path: "/admin/role-history",
        icon: History,
      },
    ],
  },

  {
    title: "الهيكل الأكاديمي",
    items: [
      {
        label: "الكليات",
        path: "/admin/faculties",
        icon: Building2,
      },
      {
        label: "التخصصات",
        path: "/admin/specialties",
        icon: GraduationCap,
      },
      {
        label: "المستويات",
        path: "/admin/levels",
        icon: Layers3,
      },
      {
        label: "السداسيات",
        path: "/admin/semesters",
        icon: BookOpen,
      },
      {
        label: "الوحدات",
        path: "/admin/modules",
        icon: Library,
      },
      {
        label: "المواد",
        path: "/admin/subjects",
        icon: FileText,
      },
      {
        label: "المقررات",
        path: "/admin/courses",
        icon: GraduationCap,
      },
    ],
  },

  {
    title: "المحتوى والمجتمع",
    items: [
      {
        label: "المراجعات",
        path: "/admin/reviews",
        icon: MessageSquare,
      },
      {
        label: "التبليغات",
        path: "/admin/reports",
        icon: Flag,
      },
    ],
  },

  {
    title: "النظام",
    items: [
      {
        label: "الإعدادات",
        path: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

export default function AdminSidebar({
  open = false,
  onClose,
}: AdminSidebarProps) {
  return (
    <aside
      className={`
        fixed
        inset-y-0
        right-0
        z-50
        flex
        w-72
        flex-col
        border-l
        border-slate-200
        bg-white
        shadow-2xl
        transition-transform
        duration-300

        lg:translate-x-0

        ${
          open
            ? "translate-x-0"
            : "translate-x-full"
        }
      `}
    >
      {/* Brand */}
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-700 text-white shadow-lg shadow-green-700/20">
            <ShieldCheck size={23} />
          </div>

          <div>
            <h1 className="text-lg font-black text-slate-950">
              UniShare
            </h1>

            <p className="text-xs font-medium text-slate-400">
              لوحة الإدارة
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          aria-label="إغلاق القائمة"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        <nav className="space-y-6">
          {navigation.map((section) => (
            <div key={section.title}>
              <p className="mb-2 px-3 text-[11px] font-black uppercase tracking-wider text-slate-400">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end ?? false}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `
                        group
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        px-3.5
                        py-3
                        text-sm
                        font-bold
                        transition-all
                        ${
                          isActive
                            ? "bg-green-700 text-white shadow-lg shadow-green-700/20"
                            : "text-slate-600 hover:bg-green-50 hover:text-green-700"
                        }
                        `
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={`
                              flex
                              h-9
                              w-9
                              shrink-0
                              items-center
                              justify-center
                              rounded-xl
                              transition
                              ${
                                isActive
                                  ? "bg-white/15"
                                  : "bg-slate-50 group-hover:bg-green-100"
                              }
                            `}
                          >
                            <Icon size={18} />
                          </span>

                          <span className="flex-1">
                            {item.label}
                          </span>

                          <ChevronLeft
                            size={16}
                            className={`
                              transition
                              ${
                                isActive
                                  ? "opacity-100"
                                  : "opacity-0 group-hover:opacity-100"
                              }
                            `}
                          />
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-slate-100 p-4">
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={16}
              className="text-green-700"
            />

            <span className="text-xs font-black text-slate-700">
              UniShare Admin
            </span>
          </div>

          <p className="mt-1 text-xs text-slate-400">
            نظام التحكم المركزي
          </p>
        </div>
      </div>
    </aside>
  );
}