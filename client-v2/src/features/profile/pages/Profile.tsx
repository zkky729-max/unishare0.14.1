import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  BookOpen,
  Calendar,
  Edit3,
  GraduationCap,
  PenLine,
  User,
  UserRound,
} from "lucide-react";

import { supabase } from "../../../lib/supabaseClient";

import PostCard from "../../posts/components/PostCard";
import type { Post } from "../../posts/types/post";

// =====================================================
// Types
// =====================================================

interface ProfileData {
  full_name: string | null;
  username: string | null;
  bio: string | null;
  age: number | null;
  avatar_url: string | null;
  faculty_id: string | null;
  specialty_id: string | null;
}

// =====================================================
// Profile Page
// =====================================================

export default function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] =
    useState<ProfileData | null>(null);

  const [faculty, setFaculty] =
    useState("");

  const [specialty, setSpecialty] =
    useState("");

  const [posts, setPosts] =
    useState<Post[]>([]);

  const [postsCount, setPostsCount] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  // ===================================================
  // Load Profile
  // ===================================================

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    setLoading(true);

    try {
      // ===============================================
      // Current User
      // ===============================================

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        navigate("/login");
        return;
      }

      // ===============================================
      // Profile
      // ===============================================

      const {
        data,
        error,
      } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (error) {
        console.error(
          "Profile error:",
          error.message
        );

        return;
      }

      setProfile(data);

      // ===============================================
      // Faculty
      // ===============================================

      if (data.faculty_id) {
        const {
          data: facultyData,
          error: facultyError,
        } = await supabase
          .from("faculties")
          .select("name")
          .eq("id", data.faculty_id)
          .single();

        if (!facultyError) {
          setFaculty(
            facultyData?.name ?? ""
          );
        }
      } else {
        setFaculty("");
      }

      // ===============================================
      // Specialty
      // ===============================================

      if (data.specialty_id) {
        const {
          data: specialtyData,
          error: specialtyError,
        } = await supabase
          .from("specialties")
          .select("name")
          .eq("id", data.specialty_id)
          .single();

        if (!specialtyError) {
          setSpecialty(
            specialtyData?.name ?? ""
          );
        }
      } else {
        setSpecialty("");
      }

      // ===============================================
      // Posts Count
      // ===============================================

      const {
        count,
        error: countError,
      } = await supabase
        .from("posts")
        .select("*", {
          count: "exact",
          head: true,
        })
        .eq("user_id", user.id);

      if (!countError) {
        setPostsCount(count ?? 0);
      }

      // ===============================================
      // User Posts
      // ===============================================

      const {
        data: postsData,
        error: postsError,
      } = await supabase
        .from("posts")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", {
          ascending: false,
        });

      if (postsError) {
        console.error(
          "Posts error:",
          postsError.message
        );

        setPosts([]);

        return;
      }

      // ===============================================
      // Convert Supabase Posts → Post type
      // ===============================================

      const formattedPosts: Post[] =
        (postsData ?? []).map(
          (post: any) => ({
            id: post.id,

            content:
              post.content ?? "",

            image:
              post.image_url ??
              undefined,

            images_urls:
              post.images_urls ??
              undefined,

            pdf:
              post.pdf_url ??
              undefined,

            audienceType:
              post.audience_type ??
              undefined,

            academicType:
              post.academic_type ??
              null,

            universityId:
              post.university_id ??
              null,

            facultyId:
              post.faculty_id ??
              null,

            specialtyId:
              post.specialty_id ??
              null,

            levelId:
              post.level_id ??
              null,

            semesterId:
              post.semester_id ??
              null,

            moduleId:
              post.module_id ??
              null,

            createdAt:
              new Date(
                post.created_at
              ).toLocaleString("ar-DZ"),

            likes: 0,

            comments: 0,

            shares: 0,

            likedByMe: false,

            isOwner: true,

            author: {
              id: user.id,

              name:
                data.full_name ??
                "مستخدم",

              avatar:
                data.avatar_url ??
                undefined,
            },
          })
        );

      setPosts(formattedPosts);
    } catch (error) {
      console.error(
        "Unexpected profile error:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  // ===================================================
  // Loading
  // ===================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-6xl">

          <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

            <div className="h-52 animate-pulse bg-gray-200" />

            <div className="p-6">

              <div className="-mt-20 h-28 w-28 animate-pulse rounded-full border-4 border-white bg-gray-200" />

              <div className="mt-5 space-y-3">
                <div className="h-7 w-56 animate-pulse rounded-lg bg-gray-200" />

                <div className="h-4 w-40 animate-pulse rounded bg-gray-200" />
              </div>

            </div>

          </div>

        </div>
      </div>
    );
  }

  // ===================================================
  // No Profile
  // ===================================================

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">

        <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-sm">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <UserRound size={30} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900">
            لم يتم العثور على الملف الشخصي
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            يرجى إكمال معلومات حسابك أولًا.
          </p>

          <button
            onClick={() =>
              navigate("/profile/edit")
            }
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-blue-600
              px-6
              py-3
              font-bold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            <Edit3 size={18} />
            تعديل الملف الشخصي
          </button>

        </div>

      </div>
    );
  }

  // ===================================================
  // Main
  // ===================================================

  return (
    <div className="min-h-screen bg-gray-50">

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* =================================================
            PROFILE HEADER
        ================================================= */}

        <section className="overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-sm">

          {/* Cover */}

          <div className="relative h-52 overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-600 to-violet-700 sm:h-64">

            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            <div className="absolute right-6 top-6 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
              UniShare Profile
            </div>

          </div>

          {/* Profile Identity */}

          <div className="relative px-5 pb-6 sm:px-8">

            <div className="-mt-16 flex flex-col gap-5 sm:-mt-20 sm:flex-row sm:items-end sm:justify-between">

              {/* Avatar + Identity */}

              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end">

                <div className="relative">

                  <img
                    src={
                      profile.avatar_url ||
                      "/avatars/default.png"
                    }
                    onError={(e) => {
                      e.currentTarget.src =
                        "/avatars/default.png";
                    }}
                    alt={
                      profile.full_name ||
                      "Profile"
                    }
                    className="
                      h-32
                      w-32
                      rounded-full
                      border-[5px]
                      border-white
                      bg-gray-100
                      object-cover
                      shadow-xl
                      sm:h-36
                      sm:w-36
                    "
                  />

                  <div className="
                    absolute
                    bottom-2
                    right-2
                    h-5
                    w-5
                    rounded-full
                    border-4
                    border-white
                    bg-emerald-500
                  " />

                </div>

                <div className="pb-1">

                  <h1 className="
                    text-2xl
                    font-black
                    tracking-tight
                    text-gray-950
                    sm:text-3xl
                  ">
                    {profile.full_name ||
                      "مستخدم"}
                  </h1>

                  <p className="mt-1 text-sm font-medium text-gray-500">
                    @{profile.username ||
                      "username"}
                  </p>

                </div>

              </div>

              {/* Edit Button */}

              <button
                onClick={() =>
                  navigate("/profile/edit")
                }
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-5
                  py-3
                  text-sm
                  font-bold
                  text-gray-800
                  shadow-sm
                  transition
                  hover:border-blue-200
                  hover:bg-blue-50
                  hover:text-blue-700
                "
              >
                <Edit3 size={18} />
                تعديل الملف الشخصي
              </button>

            </div>

            {/* Bio */}

            <div className="mt-7 max-w-3xl">

              <p className="text-base leading-8 text-gray-600">
                {profile.bio ||
                  "لا توجد نبذة شخصية مضافة حاليًا."}
              </p>

            </div>

          </div>

        </section>

        {/* =================================================
            STATS
        ================================================= */}

        <section className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">

          <ProfileStat
            icon={<PenLine size={20} />}
            value={postsCount}
            label="منشور"
          />

          <ProfileStat
            icon={<GraduationCap size={20} />}
            value={specialty || "—"}
            label="التخصص"
            largeValue
          />

          <ProfileStat
            icon={<BookOpen size={20} />}
            value={faculty || "—"}
            label="الكلية"
            largeValue
          />

        </section>

        {/* =================================================
            INFORMATION
        ================================================= */}

        <section className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Academic Information */}

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <GraduationCap size={22} />
              </div>

              <div>
                <h2 className="font-black text-gray-950">
                  المعلومات الأكاديمية
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  معلوماتك الجامعية
                </p>
              </div>

            </div>

            <div className="space-y-3">

              <InfoRow
                icon={<GraduationCap size={18} />}
                label="الكلية"
                value={
                  faculty || "غير محددة"
                }
              />

              <InfoRow
                icon={<BookOpen size={18} />}
                label="التخصص"
                value={
                  specialty ||
                  "غير محدد"
                }
              />

            </div>

          </div>

          {/* Personal Information */}

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <User size={22} />
              </div>

              <div>
                <h2 className="font-black text-gray-950">
                  المعلومات الشخصية
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  معلومات الحساب الأساسية
                </p>
              </div>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              <InfoRow
                icon={<User size={18} />}
                label="اسم المستخدم"
                value={
                  profile.username
                    ? `@${profile.username}`
                    : "غير محدد"
                }
              />

              <InfoRow
                icon={<Calendar size={18} />}
                label="العمر"
                value={
                  profile.age
                    ? `${profile.age} سنة`
                    : "غير محدد"
                }
              />

            </div>

          </div>

        </section>

        {/* =================================================
            POSTS
        ================================================= */}

        <section className="mt-8">

          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <div className="flex items-center gap-2 text-sm font-bold text-blue-600">
                <PenLine size={17} />
                نشاطك
              </div>

              <h2 className="mt-1 text-2xl font-black text-gray-950">
                منشوراتي
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                جميع المنشورات التي شاركتها على UniShare
              </p>

            </div>

            <div className="
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-full
              border
              border-blue-100
              bg-blue-50
              px-4
              py-2
              text-sm
              font-bold
              text-blue-700
            ">
              <PenLine size={16} />
              {postsCount} منشور
            </div>

          </div>

          {posts.length === 0 ? (

            <div className="
              rounded-3xl
              border
              border-dashed
              border-gray-200
              bg-white
              px-6
              py-14
              text-center
              shadow-sm
            ">

              <div className="
                mx-auto
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-gray-50
                text-gray-400
              ">
                <PenLine size={28} />
              </div>

              <h3 className="mt-5 text-lg font-black text-gray-900">
                لا توجد منشورات بعد
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
                عندما تشارك أول منشور لك، سيظهر هنا.
              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                />
              ))}

            </div>

          )}

        </section>

        {/* =================================================
            FOOTER CTA
        ================================================= */}

        <section className="
          mt-8
          overflow-hidden
          rounded-3xl
          bg-gradient-to-l
          from-gray-950
          to-blue-950
          p-6
          text-white
          shadow-xl
          sm:p-8
        ">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <div className="flex items-center gap-2 text-sm font-bold text-blue-300">
                <GraduationCap size={18} />
                UniShare
              </div>

              <h3 className="mt-2 text-xl font-black">
                حافظ على ملفك الأكاديمي محدثًا
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
                أضف معلوماتك الأكاديمية وحدث نبذتك الشخصية
                لتظهر هويتك الجامعية بشكل أفضل.
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/profile/edit")
              }
              className="
                inline-flex
                shrink-0
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-white
                px-5
                py-3
                font-black
                text-gray-900
                transition
                hover:bg-blue-50
              "
            >
              <Edit3 size={18} />
              تحديث الملف
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

// =====================================================
// Profile Stat
// =====================================================

function ProfileStat({
  icon,
  value,
  label,
  largeValue = false,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  largeValue?: boolean;
}) {
  return (
    <div className="
      rounded-2xl
      border
      border-gray-100
      bg-white
      p-5
      shadow-sm
      transition
      hover:-translate-y-0.5
      hover:shadow-md
    ">

      <div className="flex items-start justify-between gap-3">

        <div className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-blue-50
          text-blue-600
        ">
          {icon}
        </div>

      </div>

      <div
        className={`
          mt-4
          font-black
          text-gray-950
          ${
            largeValue
              ? "line-clamp-2 text-base leading-7"
              : "text-3xl"
          }
        `}
      >
        {value}
      </div>

      <p className="mt-1 text-sm font-medium text-gray-500">
        {label}
      </p>

    </div>
  );
}

// =====================================================
// Info Row
// =====================================================

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="
      flex
      items-center
      gap-4
      rounded-2xl
      border
      border-gray-100
      bg-gray-50/70
      p-4
    ">

      <div className="
        flex
        h-10
        w-10
        shrink-0
        items-center
        justify-center
        rounded-xl
        bg-white
        text-gray-500
        shadow-sm
      ">
        {icon}
      </div>

      <div className="min-w-0">

        <p className="text-xs font-medium text-gray-400">
          {label}
        </p>

        <p className="
          mt-1
          truncate
          text-sm
          font-bold
          text-gray-800
        ">
          {value}
        </p>

      </div>

    </div>
  );
}