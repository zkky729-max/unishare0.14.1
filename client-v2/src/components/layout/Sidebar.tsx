import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  GraduationCap,
  Building2,
  User,
  LogOut,
  ChevronLeft,
} from "lucide-react";

import {
  useAuth,
} from "../../features/auth/context/AuthContext";


export default function Sidebar() {
  const navigate = useNavigate();

  const {
    profile,
    signOut,
  } = useAuth();


  // =====================================================
  // User
  // =====================================================

  const displayName =
    profile?.full_name ||
    profile?.username ||
    "مستخدم";


  const avatar =
    profile?.avatar_url ||
    "/avatars/default.png";


  // =====================================================
  // Logout
  // =====================================================

  async function handleSignOut() {
    try {
      await signOut();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Sidebar logout error:",
        error
      );
    }
  }


  // =====================================================
  // Navigation
  // =====================================================

  const links = [
    {
      name: "الرئيسية",
      path: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      name: "الجامعات",
      path: "/universities",
      icon: Building2,
    },
  ];


  return (
    <aside
      dir="rtl"
      className="
        sticky
        top-0
        flex
        h-screen
        w-72
        shrink-0
        flex-col
        border-l
        border-gray-200
        bg-white
        shadow-sm
      "
    >

      {/* ================================================= */}
      {/* Brand */}
      {/* ================================================= */}

      <div
        className="
          border-b
          border-gray-100
          px-6
          py-6
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-blue-600
              to-indigo-700
              text-xl
              shadow-md
            "
          >
            🎓
          </div>


          <div>

            <h1
              className="
                text-xl
                font-bold
                tracking-tight
                text-gray-900
              "
            >
              UniShare
            </h1>


            <p
              className="
                mt-0.5
                text-xs
                text-gray-500
              "
            >
              منصتك الجامعية
            </p>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* Navigation */}
      {/* ================================================= */}

      <nav
        className="
          flex-1
          overflow-y-auto
          px-4
          py-6
        "
      >

        <p
          className="
            mb-3
            px-3
            text-[11px]
            font-bold
            uppercase
            tracking-wider
            text-gray-400
          "
        >
          التنقل
        </p>


        <div className="space-y-1.5">

          {/* ============================================= */}
          {/* Dashboard + Universities */}
          {/* ============================================= */}

          {links.map(
            (link) => {

              const Icon =
                link.icon;


              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    [
                      "group",
                      "flex",
                      "items-center",
                      "gap-3",
                      "rounded-xl",
                      "px-4",
                      "py-3",
                      "text-sm",
                      "font-medium",
                      "transition-all",
                      "duration-200",

                      isActive
                        ? [
                            "bg-blue-600",
                            "text-white",
                            "shadow-md",
                            "shadow-blue-600/20",
                          ].join(" ")
                        : [
                            "text-gray-600",
                            "hover:bg-gray-50",
                            "hover:text-gray-900",
                          ].join(" "),
                    ].join(" ")
                  }
                >

                  {({ isActive }) => (
                    <>

                      <div
                        className={`
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-lg
                          transition
                          ${
                            isActive
                              ? "bg-white/15"
                              : "bg-gray-50 group-hover:bg-white"
                          }
                        `}
                      >

                        <Icon
                          size={19}
                          strokeWidth={
                            isActive
                              ? 2.3
                              : 2
                          }
                        />

                      </div>


                      <span className="flex-1">
                        {link.name}
                      </span>


                      <ChevronLeft
                        size={16}
                        className={`
                          transition
                          ${
                            isActive
                              ? "opacity-100"
                              : "opacity-0 group-hover:-translate-x-1 group-hover:opacity-50"
                          }
                        `}
                      />

                    </>
                  )}

                </NavLink>
              );
            }
          )}


          {/* ============================================= */}
          {/* My Faculty */}
          {/* ============================================= */}

          {profile?.faculty_id ? (

            <NavLink
              to={`/faculties/${profile.faculty_id}/specialties`}
              className={({ isActive }) =>
                [
                  "group",
                  "flex",
                  "items-center",
                  "gap-3",
                  "rounded-xl",
                  "px-4",
                  "py-3",
                  "text-sm",
                  "font-medium",
                  "transition-all",
                  "duration-200",

                  isActive
                    ? [
                        "bg-blue-600",
                        "text-white",
                        "shadow-md",
                        "shadow-blue-600/20",
                      ].join(" ")
                    : [
                        "text-gray-600",
                        "hover:bg-gray-50",
                        "hover:text-gray-900",
                      ].join(" "),
                ].join(" ")
              }
            >

              {({ isActive }) => (
                <>

                  <div
                    className={`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      transition
                      ${
                        isActive
                          ? "bg-white/15"
                          : "bg-gray-50 group-hover:bg-white"
                      }
                    `}
                  >

                    <GraduationCap
                      size={19}
                      strokeWidth={
                        isActive
                          ? 2.3
                          : 2
                      }
                    />

                  </div>


                  <span className="flex-1">
                    كليتي
                  </span>


                  <ChevronLeft
                    size={16}
                    className={`
                      transition
                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:-translate-x-1 group-hover:opacity-50"
                      }
                    `}
                  />

                </>
              )}

            </NavLink>

          ) : (

            <div
              className="
                rounded-xl
                border
                border-dashed
                border-gray-200
                px-4
                py-3
                text-sm
                text-gray-400
              "
            >
              لم يتم تحديد الكلية
            </div>

          )}


          {/* ============================================= */}
          {/* Profile */}
          {/* ============================================= */}

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              [
                "group",
                "flex",
                "items-center",
                "gap-3",
                "rounded-xl",
                "px-4",
                "py-3",
                "text-sm",
                "font-medium",
                "transition-all",
                "duration-200",

                isActive
                  ? [
                      "bg-blue-600",
                      "text-white",
                      "shadow-md",
                      "shadow-blue-600/20",
                    ].join(" ")
                  : [
                      "text-gray-600",
                      "hover:bg-gray-50",
                      "hover:text-gray-900",
                    ].join(" "),
              ].join(" ")
            }
          >

            {({ isActive }) => (
              <>

                <div
                  className={`
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    transition
                    ${
                      isActive
                        ? "bg-white/15"
                        : "bg-gray-50 group-hover:bg-white"
                    }
                  `}
                >

                  <User
                    size={19}
                    strokeWidth={
                      isActive
                        ? 2.3
                        : 2
                    }
                  />

                </div>


                <span className="flex-1">
                  الملف الشخصي
                </span>


                <ChevronLeft
                  size={16}
                  className={`
                    transition
                    ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0 group-hover:-translate-x-1 group-hover:opacity-50"
                    }
                  `}
                />

              </>
            )}

          </NavLink>

        </div>

      </nav>


      {/* ================================================= */}
      {/* User Card */}
      {/* ================================================= */}

      <div
        className="
          border-t
          border-gray-100
          p-4
        "
      >

        <div
          className="
            rounded-2xl
            bg-gray-50
            p-3
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <img
              src={avatar}
              alt={displayName}
              onError={(event) => {
                event.currentTarget.src =
                  "/avatars/default.png";
              }}
              className="
                h-10
                w-10
                shrink-0
                rounded-xl
                object-cover
                ring-2
                ring-white
              "
            />


            <div
              className="
                min-w-0
                flex-1
              "
            >

              <p
                className="
                  truncate
                  text-sm
                  font-semibold
                  text-gray-900
                "
              >
                {displayName}
              </p>


              <p
                className="
                  mt-0.5
                  truncate
                  text-xs
                  text-gray-500
                "
              >
                {profile?.role || "Student"}
              </p>

            </div>

          </div>


          {/* Logout */}

          <button
            type="button"
            onClick={handleSignOut}
            className="
              mt-3
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-gray-200
              bg-white
              px-3
              py-2.5
              text-sm
              font-medium
              text-gray-600
              transition
              hover:border-red-200
              hover:bg-red-50
              hover:text-red-600
            "
          >

            <LogOut size={17} />

            تسجيل الخروج

          </button>

        </div>

      </div>

    </aside>
  );
}