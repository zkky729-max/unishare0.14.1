import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  ChevronLeft,
  Sparkles,
  Users,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import { supabase } from "@/lib/supabaseClient";

// =====================================================
// Types
// =====================================================

interface Faculty {
  id: string;
  name: string;
  description?: string | null;
  university_id?: string | null;
}

interface Specialty {
  id: string;
  name: string;
  faculty_id?: string;
}

// =====================================================
// Page
// =====================================================

export default function FacultySpacePage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const [faculty, setFaculty] =
    useState<Faculty | null>(null);

  const [specialties, setSpecialties] =
    useState<Specialty[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // ===================================================
  // Load Faculty
  // ===================================================

  useEffect(() => {
    async function loadFacultySpace() {
      if (!id) {
        setError("معرف الكلية غير موجود");
        setLoading(false);
        return;
      }

      try {
        // =============================================
        // Faculty
        // =============================================

        const {
          data: facultyData,
          error: facultyError,
        } = await supabase
          .from("faculties")
          .select(
            "id,name,description,university_id"
          )
          .eq("id", id)
          .single();

        if (facultyError) {
          throw facultyError;
        }

        setFaculty(facultyData);

        // =============================================
        // Specialties
        // =============================================

        const {
          data: specialtiesData,
          error: specialtiesError,
        } = await supabase
          .from("specialties")
          .select(
            "id,name,faculty_id"
          )
          .eq("faculty_id", id)
          .order("name");

        if (specialtiesError) {
          throw specialtiesError;
        }

        setSpecialties(
          specialtiesData ?? []
        );
      } catch (err: any) {
        console.error(
          "Faculty Space error:",
          err
        );

        setError(
          err?.message ||
            "تعذر تحميل مساحة الكلية"
        );
      } finally {
        setLoading(false);
      }
    }

    loadFacultySpace();
  }, [id]);

  // ===================================================
  // Loading
  // ===================================================

  if (loading) {
    return (
      <div
        className="
          min-h-screen
          bg-gray-50
          flex
          items-center
          justify-center
          p-6
        "
      >
        <div
          className="
            w-full
            max-w-xl
            rounded-3xl
            border
            border-gray-100
            bg-white
            p-10
            shadow-sm
          "
        >
          <div
            className="
              flex
              flex-col
              items-center
              text-center
            "
          >
            <div
              className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-green-50
                text-green-700
              "
            >
              <Building2 size={30} />
            </div>

            <h2
              className="
                mt-5
                text-xl
                font-bold
                text-gray-900
              "
            >
              جاري تحميل مساحة الكلية...
            </h2>

            <p
              className="
                mt-2
                text-sm
                text-gray-500
              "
            >
              يتم تحميل بيانات الكلية والتخصصات.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ===================================================
  // Error
  // ===================================================

  if (error) {
    return (
      <div
        className="
          min-h-screen
          bg-gray-50
          flex
          items-center
          justify-center
          p-6
        "
      >
        <div
          className="
            w-full
            max-w-xl
            rounded-3xl
            border
            border-red-100
            bg-white
            p-10
            shadow-sm
          "
        >
          <div
            className="
              flex
              flex-col
              items-center
              text-center
            "
          >
            <div
              className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-red-50
                text-red-600
              "
            >
              <Building2 size={30} />
            </div>

            <h2
              className="
                mt-5
                text-xl
                font-bold
                text-gray-900
              "
            >
              تعذر تحميل الكلية
            </h2>

            <p
              className="
                mt-3
                text-sm
                text-red-600
                break-words
              "
            >
              {error}
            </p>

            <button
              onClick={() =>
                navigate("/faculties")
              }
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-green-700
                px-5
                py-3
                font-semibold
                text-white
                transition
                hover:bg-green-800
              "
            >
              <ArrowRight size={18} />

              العودة إلى الكليات
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!faculty) {
    return null;
  }

  // ===================================================
  // Main
  // ===================================================

  return (
    <div
      className="
        min-h-screen
        bg-gray-50
      "
    >
      {/* =================================================
          HERO
      ================================================= */}

      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-gray-950
          via-gray-900
          to-green-950
        "
      >
        {/* Decorative background */}

        <div
          className="
            pointer-events-none
            absolute
            -right-32
            -top-32
            h-96
            w-96
            rounded-full
            bg-green-500/20
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-40
            -left-20
            h-96
            w-96
            rounded-full
            bg-lime-400/10
            blur-3xl
          "
        />

        <div
          className="
            relative
            z-10
            mx-auto
            max-w-7xl
            px-5
            py-6
            lg:px-8
          "
        >
          {/* Breadcrumb */}

          <div
            className="
              mb-12
              flex
              items-center
              gap-2
              text-sm
              text-white/70
            "
          >
            <button
              onClick={() =>
                navigate("/")
              }
              className="
                transition
                hover:text-white
              "
            >
              الرئيسية
            </button>

            <ChevronLeft size={15} />

            <button
              onClick={() =>
                navigate("/faculties")
              }
              className="
                transition
                hover:text-white
              "
            >
              الكليات
            </button>

            <ChevronLeft size={15} />

            <span
              className="
                truncate
                font-medium
                text-white
              "
            >
              {faculty.name}
            </span>
          </div>

          {/* Hero Content */}

          <div
            className="
              grid
              gap-10
              pb-14
              lg:grid-cols-[1fr_300px]
              lg:items-center
            "
          >
            {/* Faculty Information */}

            <div className="max-w-4xl">
              <div
                className="
                  mb-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-green-400/30
                  bg-green-500/15
                  px-4
                  py-2
                  text-sm
                  font-bold
                  text-green-300
                "
              >
                <Sparkles size={16} />

                Faculty Space
              </div>

              <h1
                className="
                  max-w-4xl
                  text-4xl
                  font-black
                  leading-[1.15]
                  tracking-tight
                  text-white
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                {faculty.name}
              </h1>

              {/* Faculty Meta */}

              <div
                className="
                  mt-6
                  flex
                  flex-wrap
                  items-center
                  gap-4
                  text-white/80
                "
              >
                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                  "
                >
                  <Building2
                    size={18}
                    className="text-green-400"
                  />

                  كلية أكاديمية
                </span>

                <span
                  className="
                    hidden
                    text-white/30
                    sm:block
                  "
                >
                  •
                </span>

                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                  "
                >
                  <BookOpen
                    size={18}
                    className="text-green-400"
                  />

                  {specialties.length} تخصص
                </span>

                <span
                  className="
                    hidden
                    text-white/30
                    sm:block
                  "
                >
                  •
                </span>

                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                  "
                >
                  <Users
                    size={18}
                    className="text-green-400"
                  />

                  مجتمع الطلاب
                </span>
              </div>

              {/* Description */}

              <p
                className="
                  mt-6
                  max-w-3xl
                  text-base
                  leading-8
                  text-white/70
                  md:text-lg
                "
              >
                {faculty.description ||
                  `مساحة أكاديمية خاصة بكلية ${faculty.name}، تجمع الطلبة حول التخصصات والمعلومات الجامعية.`}
              </p>

              {/* Action */}

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() =>
                    document
                      .getElementById(
                        "specialties"
                      )
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-green-600
                    px-6
                    py-3.5
                    font-bold
                    text-white
                    shadow-lg
                    shadow-green-900/30
                    transition
                    hover:bg-green-500
                  "
                >
                  <BookOpen size={19} />

                  استكشف التخصصات

                  <ArrowLeft size={17} />
                </button>
              </div>
            </div>

            {/* Faculty Identity Card */}

            <div
              className="
                flex
                justify-center
                lg:justify-end
              "
            >
              <div
                className="
                  flex
                  h-56
                  w-56
                  flex-col
                  items-center
                  justify-center
                  rounded-[2rem]
                  border
                  border-white/10
                  bg-white/10
                  p-8
                  text-center
                  shadow-2xl
                  backdrop-blur-xl
                  sm:h-64
                  sm:w-64
                  lg:h-72
                  lg:w-72
                "
              >
                <div
                  className="
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-2xl
                    bg-green-500/20
                    text-green-300
                    ring-1
                    ring-green-400/20
                  "
                >
                  <Building2 size={40} />
                </div>

                <p
                  className="
                    mt-5
                    text-sm
                    font-medium
                    text-white/60
                  "
                >
                  Academic Faculty
                </p>

                <p
                  className="
                    mt-2
                    line-clamp-3
                    text-sm
                    font-bold
                    text-white
                  "
                >
                  {faculty.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main
        className="
          mx-auto
          max-w-7xl
          px-5
          pb-16
          lg:px-8
        "
      >
        {/* =================================================
            STATS
        ================================================= */}

        <section
          className="
            relative
            z-20
            -mt-8
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-2
            md:gap-4
          "
        >
          <StatCard
            icon={<BookOpen size={23} />}
            value={specialties.length}
            label="تخصصات"
            description="التخصصات التابعة للكلية"
          />

          <StatCard
            icon={<Users size={23} />}
            value="Community"
            label="مجتمع الطلاب"
            description="مجتمع الطلبة داخل الكلية"
          />
        </section>

        {/* =================================================
            SPACE NAVIGATION
        ================================================= */}

        <section
          className="
            mt-8
            grid
            grid-cols-2
            rounded-2xl
            border
            border-gray-100
            bg-white
            p-2
            shadow-sm
          "
        >
          <SpaceTab
            active
            icon={<BookOpen size={18} />}
            label="التخصصات"
            onClick={() =>
              document
                .getElementById(
                  "specialties"
                )
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          />

          <SpaceTab
            icon={<Building2 size={18} />}
            label="عن الكلية"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          />
        </section>

        {/* =================================================
            SPECIALTIES
        ================================================= */}

        <section
          id="specialties"
          className="
            mt-16
            scroll-mt-8
          "
        >
          <div
            className="
              mb-8
              flex
              flex-col
              gap-5
              md:flex-row
              md:items-end
              md:justify-between
            "
          >
            <div>
              <div
                className="
                  mb-3
                  inline-flex
                  items-center
                  gap-2
                  font-bold
                  text-green-700
                "
              >
                <BookOpen size={21} />

                Academic Programs
              </div>

              <h2
                className="
                  text-3xl
                  font-black
                  text-gray-950
                  md:text-4xl
                "
              >
                تخصصات الكلية
              </h2>

              <p
                className="
                  mt-3
                  leading-7
                  text-gray-500
                "
              >
                استكشف التخصصات والمسارات الأكاديمية
                التابعة لهذه الكلية.
              </p>
            </div>

            <div
              className="
                inline-flex
                shrink-0
                items-center
                gap-2
                rounded-full
                border
                border-green-100
                bg-green-50
                px-4
                py-2
                text-sm
                font-bold
                text-green-700
              "
            >
              <BookOpen size={17} />

              {specialties.length} تخصص
            </div>
          </div>

          {specialties.length === 0 ? (
            <div
              className="
                rounded-3xl
                border
                border-gray-100
                bg-white
                p-12
                text-center
                text-gray-500
                shadow-sm
              "
            >
              لا توجد تخصصات مرتبطة بهذه الكلية حاليًا.
            </div>
          ) : (
            <div
              className="
                grid
                grid-cols-1
                gap-5
                sm:grid-cols-2
                lg:grid-cols-3
              "
            >
              {specialties.map(
                (specialty, index) => (
                  <SpecialtyCard
                    key={specialty.id}
                    specialty={specialty}
                    index={index}
                    onClick={() =>
                      navigate(
                        `/specialties/${specialty.id}/levels`
                      )
                    }
                  />
                )
              )}
            </div>
          )}
        </section>

        {/* =================================================
            BOTTOM INFORMATION
        ================================================= */}

        <section
          className="
            relative
            mt-14
            overflow-hidden
            rounded-[2rem]
            bg-gradient-to-l
            from-gray-900
            to-green-800
            p-8
            text-white
            shadow-xl
            md:p-10
          "
        >
          <div
            className="
              pointer-events-none
              absolute
              -left-24
              -top-24
              h-64
              w-64
              rounded-full
              bg-white/10
              blur-3xl
            "
          />

          <div
            className="
              relative
              flex
              flex-col
              gap-6
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            <div>
              <div
                className="
                  mb-3
                  flex
                  items-center
                  gap-3
                "
              >
                <Building2 size={30} />

                <span className="font-bold">
                  UniShare Faculty
                </span>
              </div>

              <h3
                className="
                  text-2xl
                  font-black
                  md:text-3xl
                "
              >
                استكشف المسار الأكاديمي
              </h3>

              <p
                className="
                  mt-2
                  leading-7
                  text-white/75
                "
              >
                اختر تخصصك للانتقال إلى المستويات
                والمسار الأكاديمي الخاص به.
              </p>
            </div>

            <button
              onClick={() =>
                document
                  .getElementById(
                    "specialties"
                  )
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              className="
                inline-flex
                shrink-0
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-white
                px-6
                py-3.5
                font-black
                text-green-800
                transition
                hover:bg-green-50
              "
            >
              استكشف التخصصات

              <ArrowLeft size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

// =====================================================
// Stat Card
// =====================================================

function StatCard({
  icon,
  value,
  label,
  description,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  description: string;
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-100
        bg-white
        p-5
        shadow-sm
        md:p-6
      "
    >
      <div
        className="
          mb-4
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          bg-green-50
          text-green-700
        "
      >
        {icon}
      </div>

      <div
        className="
          text-2xl
          font-black
          text-green-700
          md:text-3xl
        "
      >
        {value}
      </div>

      <div
        className="
          mt-1
          text-sm
          font-bold
          text-gray-800
          md:text-base
        "
      >
        {label}
      </div>

      <div
        className="
          mt-1.5
          hidden
          text-xs
          text-gray-400
          sm:block
        "
      >
        {description}
      </div>
    </div>
  );
}

// =====================================================
// Space Tab
// =====================================================

function SpaceTab({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative
        flex
        items-center
        justify-center
        gap-2
        rounded-xl
        px-4
        py-3.5
        text-sm
        font-bold
        transition

        ${
          active
            ? "bg-green-50 text-green-700"
            : "text-gray-500 hover:bg-gray-50 hover:text-green-700"
        }
      `}
    >
      {icon}

      {label}

      {active && (
        <span
          className="
            absolute
            bottom-0
            left-6
            right-6
            h-0.5
            rounded-full
            bg-green-700
          "
        />
      )}
    </button>
  );
}

// =====================================================
// Specialty Card
// =====================================================

function SpecialtyCard({
  specialty,
  index,
  onClick,
}: {
  specialty: Specialty;
  index: number;
  onClick: () => void;
}) {
  const accentStyles = [
    {
      background: "bg-blue-50",
      icon: "text-blue-600",
    },
    {
      background: "bg-green-50",
      icon: "text-green-600",
    },
    {
      background: "bg-violet-50",
      icon: "text-violet-600",
    },
    {
      background: "bg-amber-50",
      icon: "text-amber-600",
    },
  ];

  const style =
    accentStyles[
      index % accentStyles.length
    ];

  return (
    <article
      className="
        group
        flex
        min-h-[250px]
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-gray-100
        bg-white
        shadow-sm
        transition
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      {/* Header */}

      <div
        className={`
          relative
          flex
          h-32
          items-center
          justify-center
          overflow-hidden
          ${style.background}
        `}
      >
        <div
          className="
            absolute
            -right-8
            -top-8
            h-28
            w-28
            rounded-full
            bg-white/60
          "
        />

        <div
          className="
            absolute
            -bottom-10
            -left-10
            h-32
            w-32
            rounded-full
            bg-white/50
          "
        />

        <div
          className={`
            relative
            z-10
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-white
            shadow-lg
            ${style.icon}
            transition
            duration-300
            group-hover:scale-105
          `}
        >
          <BookOpen size={30} />
        </div>
      </div>

      {/* Content */}

      <div
        className="
          flex
          flex-1
          flex-col
          p-5
        "
      >
        <h3
          className="
            line-clamp-2
            min-h-[56px]
            text-base
            font-black
            leading-7
            text-gray-900
          "
        >
          {specialty.name}
        </h3>

        <p
          className="
            mt-2
            text-sm
            leading-6
            text-gray-500
          "
        >
          تخصص أكاديمي ضمن الكلية
        </p>

        <button
          onClick={onClick}
          className="
            mt-auto
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-green-700
            py-3
            font-bold
            text-white
            transition
            hover:bg-green-800
            active:scale-[0.98]
          "
        >
          استكشف التخصص

          <ArrowLeft size={18} />
        </button>
      </div>
    </article>
  );
}