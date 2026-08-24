import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  BookOpen,
  FileText,
  HelpCircle,
  ClipboardCheck,
  Plus,
  GraduationCap,
} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";

import AcademicComposer from "../../posts/components/AcademicComposer";
import { getPosts } from "../../posts/api/getPosts";

import type {
  Post,
  AcademicPostType,
} from "../../posts/types/post";

// ======================================================
// Types
// ======================================================

type SemesterInfo = {
  id: string;
  name: string;
  semester_number: number;
  level_id: string;

  // يتم جلبه من المستوى
  specialty_id: string | null;
};

type ContentFilter = "all" | AcademicPostType;

// ======================================================
// Page
// ======================================================

export default function SemesterSpacePage() {
  const { semesterId } = useParams<{
    semesterId: string;
  }>();

  const navigate = useNavigate();

  // ====================================================
  // State
  // ====================================================

  const [semester, setSemester] =
    useState<SemesterInfo | null>(null);

  const [posts, setPosts] =
    useState<Post[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [postsLoading, setPostsLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [activeFilter, setActiveFilter] =
    useState<ContentFilter>("all");

  const [showComposer, setShowComposer] =
    useState(false);

  // ====================================================
  // Load Semester
  // ====================================================

  useEffect(() => {
    if (!semesterId) {
      setError("معرف السداسي غير موجود.");
      setLoading(false);
      return;
    }

    async function loadSemester() {
      try {
        setLoading(true);
        setError(null);

        // =================================================
        // IMPORTANT
        //
        // لا نعتمد على profiles لتحديد المستوى.
        //
        // المسار:
        //
        // semester
        //    ↓
        // level
        //    ↓
        // specialty
        //
        // =================================================

        const {
          data,
          error: semesterError,
        } = await supabase
          .from("semesters")
          .select(`
            id,
            name,
            semester_number,
            level_id,
            levels (
              specialty_id
            )
          `)
          .eq("id", semesterId)
          .maybeSingle();

        if (semesterError) {
          console.error(
            "LOAD SEMESTER ERROR:",
            semesterError
          );

          throw semesterError;
        }

        if (!data) {
          throw new Error(
            "لم يتم العثور على هذا السداسي."
          );
        }

        // =================================================
        // Resolve Level
        // =================================================

        const levelData =
          Array.isArray(data.levels)
            ? data.levels[0]
            : data.levels;

        const specialtyId =
          levelData?.specialty_id ?? null;

        // =================================================
        // Final Semester Context
        // =================================================

        setSemester({
          id: data.id,
          name: data.name,
          semester_number:
            data.semester_number,
          level_id: data.level_id,
          specialty_id: specialtyId,
        });
      } catch (err) {
        console.error(
          "LOAD SEMESTER ERROR:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "تعذر تحميل السداسي."
        );
      } finally {
        setLoading(false);
      }
    }

    loadSemester();
  }, [semesterId]);

  // ====================================================
  // Load Posts
  // ====================================================

  useEffect(() => {
    if (!semesterId) {
      return;
    }

    async function loadPosts() {
      try {
        setPostsLoading(true);

        const data = await getPosts(
          "all",
          {
            semesterId,
          }
        );

        setPosts(data);
      } catch (err) {
        console.error(
          "LOAD SEMESTER POSTS ERROR:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "تعذر تحميل المنشورات."
        );
      } finally {
        setPostsLoading(false);
      }
    }

    loadPosts();
  }, [semesterId]);

  // ====================================================
  // Filter Posts
  // ====================================================

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") {
      return posts;
    }

    return posts.filter(
      (post) =>
        post.academicType === activeFilter
    );
  }, [posts, activeFilter]);

  // ====================================================
  // Categories
  // ====================================================

  const categories = [
    {
      id: "all" as ContentFilter,
      label: "الكل",
      icon: GraduationCap,
      description: "كل محتوى السداسي",
    },

    {
      id: "lesson" as ContentFilter,
      label: "الدروس",
      icon: BookOpen,
      description: "الدروس والمحاضرات",
    },

    {
      id: "summary" as ContentFilter,
      label: "الملخصات",
      icon: FileText,
      description: "ملخصات مفيدة للمراجعة",
    },

    {
      id: "exam" as ContentFilter,
      label: "الامتحانات",
      icon: ClipboardCheck,
      description: "اختبارات وامتحانات سابقة",
    },

    {
      id: "question" as ContentFilter,
      label: "الأسئلة",
      icon: HelpCircle,
      description: "أسئلة ومناقشات أكاديمية",
    },
  ];

  // ====================================================
  // Loading
  // ====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="animate-pulse space-y-6">

            <div className="h-40 rounded-3xl bg-white" />

            <div className="grid gap-4 md:grid-cols-4">
              <div className="h-28 rounded-2xl bg-white" />
              <div className="h-28 rounded-2xl bg-white" />
              <div className="h-28 rounded-2xl bg-white" />
              <div className="h-28 rounded-2xl bg-white" />
            </div>

          </div>
        </div>
      </div>
    );
  }

  // ====================================================
  // Error
  // ====================================================

  if (error || !semester) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl">
            ⚠️
          </div>

          <h1 className="text-xl font-bold text-slate-900">
            تعذر تحميل السداسي
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {error ?? "تعذر العثور على السداسي."}
          </p>

          <button
            onClick={() => navigate(-1)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft size={18} />
            العودة
          </button>

        </div>
      </div>
    );
  }

  // ====================================================
  // Render
  // ====================================================

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* =================================================
            Back
        ================================================= */}

        <button
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft size={18} />
          العودة
        </button>

        {/* =================================================
            Hero
        ================================================= */}

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 text-white shadow-xl sm:p-8">

          <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/10 blur-2xl" />

          <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">

            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <GraduationCap size={25} />
              </div>

              <div>

                <p className="text-sm font-medium text-white/70">
                  المساحة الأكاديمية
                </p>

                <h1 className="text-2xl font-black sm:text-3xl">
                  {semester.name}
                </h1>

              </div>

            </div>

            <p className="max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              مساحة مخصصة لمحتوى هذا السداسي.
              شارك الدروس والملخصات والامتحانات
              والأسئلة مع زملائك.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <div className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur">
                الفصل الدراسي{" "}
                {semester.semester_number}
              </div>

              <div className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur">
                {posts.length} منشور
              </div>

            </div>

          </div>
        </section>

        {/* =================================================
            Categories
        ================================================= */}

        <section className="mt-6">

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">

            {categories.map((category) => {
              const Icon = category.icon;

              const active =
                activeFilter === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() =>
                    setActiveFilter(category.id)
                  }
                  className={`group rounded-2xl border p-4 text-right transition-all duration-200 ${
                    active
                      ? "border-indigo-200 bg-indigo-50 shadow-sm"
                      : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-indigo-100 hover:shadow-sm"
                  }`}
                >

                  <div
                    className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
                      active
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                    }`}
                  >
                    <Icon size={19} />
                  </div>

                  <p
                    className={`text-sm font-bold ${
                      active
                        ? "text-indigo-700"
                        : "text-slate-800"
                    }`}
                  >
                    {category.label}
                  </p>

                  <p className="mt-1 hidden text-[11px] leading-5 text-slate-400 sm:block">
                    {category.description}
                  </p>

                </button>
              );
            })}

          </div>
        </section>

        {/* =================================================
            Composer
        ================================================= */}

        <section className="mt-6">

          {!showComposer ? (

            <button
              onClick={() =>
                setShowComposer(true)
              }
              className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-right shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Plus size={22} />
              </div>

              <div>

                <p className="text-sm font-bold text-slate-800">
                  شارك شيئًا مفيدًا
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  أضف درسًا، ملخصًا، امتحانًا
                  أو سؤالًا لطلاب السداسي
                </p>

              </div>

            </button>

          ) : (

            <div>

              <AcademicComposer
                semesterId={semester.id}
              />

              <button
                onClick={() =>
                  setShowComposer(false)
                }
                className="mt-3 text-xs font-medium text-slate-400 hover:text-slate-700"
              >
                إغلاق
              </button>

            </div>

          )}

        </section>

        {/* =================================================
            Posts
        ================================================= */}

        <section className="mt-8">

          <div className="mb-4 flex items-center justify-between">

            <div>

              <h2 className="text-xl font-black text-slate-900">
                {activeFilter === "all"
                  ? "المحتوى الأكاديمي"
                  : categories.find(
                      (item) =>
                        item.id === activeFilter
                    )?.label}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                محتوى خاص بهذا السداسي
              </p>

            </div>

            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 shadow-sm">
              {filteredPosts.length}
            </span>

          </div>

          {/* Loading */}

          {postsLoading ? (

            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center">

              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />

              <p className="mt-4 text-sm text-slate-400">
                جاري تحميل المنشورات...
              </p>

            </div>

          ) : filteredPosts.length === 0 ? (

            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                {activeFilter === "lesson"
                  ? "📚"
                  : activeFilter === "summary"
                  ? "📝"
                  : activeFilter === "exam"
                  ? "📄"
                  : activeFilter === "question"
                  ? "❓"
                  : "🎓"}
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-800">
                لا يوجد محتوى بعد
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                كن أول من يشارك محتوى
                مفيدًا مع طلاب هذا السداسي.
              </p>

              <button
                onClick={() =>
                  setShowComposer(true)
                }
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <Plus size={18} />
                إنشاء منشور
              </button>

            </div>

          ) : (

            <div className="space-y-5">

              {filteredPosts.map((post) => (
                <SemesterPostCard
                  key={post.id}
                  post={post}
                />
              ))}

            </div>

          )}

        </section>

      </div>
    </div>
  );
}

// ======================================================
// Semester Post Card
// ======================================================

function SemesterPostCard({
  post,
}: {
  post: Post;
}) {
  const typeConfig: Record<
    string,
    {
      label: string;
      icon: string;
    }
  > = {
    lesson: {
      label: "درس",
      icon: "📚",
    },

    summary: {
      label: "ملخص",
      icon: "📝",
    },

    exam: {
      label: "امتحان",
      icon: "📄",
    },

    question: {
      label: "سؤال",
      icon: "❓",
    },
  };

  const config = post.academicType
    ? typeConfig[post.academicType]
    : null;

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">

      <div className="p-5 sm:p-6">

        <div className="flex items-start justify-between gap-4">

          <div className="flex items-center gap-3">

            {post.author.avatar ? (
              <img
                src={post.author.avatar}
                alt=""
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                {post.author.name
                  ?.charAt(0)
                  ?.toUpperCase() ?? "U"}
              </div>
            )}

            <div>

              <p className="text-sm font-bold text-slate-800">
                {post.author.name}
              </p>

              <p className="mt-0.5 text-xs text-slate-400">
                {post.createdAt}
              </p>

            </div>

          </div>

          {config && (
            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600">
              {config.icon} {config.label}
            </span>
          )}

        </div>

        <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-700 sm:text-base">
          {post.content}
        </p>

        {post.images_urls &&
          post.images_urls.length > 0 && (
            <div className="mt-5 grid gap-2 sm:grid-cols-2">

              {post.images_urls.map(
                (image, index) => (
                  <img
                    key={`${image}-${index}`}
                    src={image}
                    alt=""
                    className="max-h-96 w-full rounded-2xl object-cover"
                  />
                )
              )}

            </div>
          )}

        {post.pdf && (
          <a
            href={post.pdf}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 transition hover:bg-red-100"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-600">
              📄
            </div>

            <div>

              <p className="text-sm font-bold text-red-700">
                ملف PDF
              </p>

              <p className="text-xs text-red-500">
                فتح الملف
              </p>

            </div>

          </a>
        )}

      </div>

      <div className="flex items-center gap-5 border-t border-slate-100 px-5 py-3 text-xs text-slate-400 sm:px-6">
        <span>❤️ {post.likes}</span>
        <span>💬 {post.comments}</span>
      </div>

    </article>
  );
}