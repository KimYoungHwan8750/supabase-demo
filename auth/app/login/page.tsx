import { login } from "@/app/auth/actions";
import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-sm space-y-6 p-8">
        <h1 className="text-center text-2xl font-bold dark:text-white">
          로그인
        </h1>

        {error && (
          <p className="rounded bg-red-100 p-3 text-sm text-red-700">{error}</p>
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
            placeholder="비밀번호"
            required
            minLength={6}
            className="w-full rounded border px-3 py-2"
          />
          <button
            formAction={login}
            className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
          >
            로그인
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          계정이 없으신가요?{" "}
          <Link href="/signup" className="text-blue-600 underline">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}
