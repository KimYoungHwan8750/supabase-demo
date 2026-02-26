import { signup } from "@/app/auth/actions";
import Link from "next/link";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const { error, message } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-sm space-y-6 p-8">
        <h1 className="text-center text-2xl font-bold dark:text-white">
          회원가입
        </h1>

        {error && (
          <p className="rounded bg-red-100 p-3 text-sm text-red-700">{error}</p>
        )}
        {message && (
          <p className="rounded bg-green-100 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        <form className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="이메일"
            required
            className="w-full rounded border px-3 py-2"
          />
          <input
            name="password"
            type="password"
            placeholder="비밀번호 (6자 이상)"
            required
            minLength={6}
            className="w-full rounded border px-3 py-2"
          />
          <button
            formAction={signup}
            className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
          >
            회원가입
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-blue-600 underline">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
