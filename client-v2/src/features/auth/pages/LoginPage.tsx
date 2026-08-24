import {
  useState,
} from "react";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Loader2,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import AuthLayout from "../components/AuthLayout";

import { supabase } from "../../../lib/supabaseClient";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // =====================================================
  // Login
  // =====================================================

  async function handleLogin(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const {
        data,
        error: loginError,
      } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw new Error(
          loginError.message
        );
      }

      if (!data.user) {
        throw new Error(
          "لم يتم العثور على المستخدم بعد تسجيل الدخول."
        );
      }

      if (!data.session) {
        throw new Error(
          "تم تسجيل الدخول ولكن لم يتم إنشاء جلسة."
        );
      }

      // -----------------------------------------------
      // تم تسجيل الدخول بنجاح
      // -----------------------------------------------

      navigate(
        "/dashboard",
        {
          replace: true,
        }
      );
    } catch (err) {
      console.error(
        "Login error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "البريد الإلكتروني أو كلمة المرور غير صحيحة."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="تسجيل الدخول"
      subtitle="ادخل إلى حسابك في UniShare"
    >
      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >
        {/* =================================================
            Email
        ================================================= */}

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            البريد الإلكتروني
          </label>

          <div className="relative">
            <Mail
              size={20}
              className="absolute left-3 top-3.5 text-gray-400"
            />

            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="example@email.com"
              className="
                w-full
                rounded-xl
                border
                border-gray-300
                py-3
                pl-10
                pr-4
                outline-none
                transition
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500
              "
            />
          </div>
        </div>

        {/* =================================================
            Password
        ================================================= */}

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            كلمة المرور
          </label>

          <div className="relative">
            <Lock
              size={20}
              className="absolute left-3 top-3.5 text-gray-400"
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="********"
              className="
                w-full
                rounded-xl
                border
                border-gray-300
                py-3
                pl-10
                pr-12
                outline-none
                transition
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500
              "
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  (value) => !value
                )
              }
              className="
                absolute
                right-3
                top-3.5
                text-gray-400
                transition
                hover:text-gray-600
              "
              aria-label={
                showPassword
                  ? "إخفاء كلمة المرور"
                  : "إظهار كلمة المرور"
              }
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>
        </div>

        {/* =================================================
            Error
        ================================================= */}

        {error && (
          <div
            role="alert"
            className="
              rounded-xl
              border
              border-red-200
              bg-red-50
              p-3
              text-sm
              text-red-600
            "
          >
            {error}
          </div>
        )}

        {/* =================================================
            Submit
        ================================================= */}

        <button
          type="submit"
          disabled={loading}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            transition
            hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loading ? (
            <>
              <Loader2
                size={20}
                className="animate-spin"
              />

              جاري تسجيل الدخول...
            </>
          ) : (
            "دخول"
          )}
        </button>
      </form>

      {/* ===================================================
          Register
      =================================================== */}

      <p
        className="
          mt-6
          text-center
          text-sm
          text-gray-500
        "
      >
        ليس لديك حساب؟

        <Link
          to="/register"
          className="
            ml-2
            font-semibold
            text-blue-600
            hover:text-blue-700
          "
        >
          إنشاء حساب
        </Link>
      </p>
    </AuthLayout>
  );
}