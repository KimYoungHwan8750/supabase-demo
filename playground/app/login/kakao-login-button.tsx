"use client";

import { createClient } from "@/lib/supabase/client";

export default function KakaoLoginButton() {
  const handleKakaoLogin = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "kakao",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        scopes: "profile_nickname profile_image",
      },
    });

    if (error) {
      console.error("카카오 로그인 에러:", error.message);
    }
  };

  return (
    <button
      type="button"
      onClick={handleKakaoLogin}
      className="flex w-full items-center justify-center gap-2 rounded bg-[#FEE500] py-2 font-medium text-[#000000D9] hover:bg-[#FDD835]"
    >
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path
          fill="#000000D9"
          d="M9 1C4.58 1 1 3.79 1 7.21c0 2.17 1.44 4.07 3.62 5.18l-.92 3.41c-.08.3.26.54.52.37L8.06 13.5c.31.03.62.05.94.05 4.42 0 8-2.79 8-6.24S13.42 1 9 1z"
        />
      </svg>
      카카오 로그인
    </button>
  );
}
