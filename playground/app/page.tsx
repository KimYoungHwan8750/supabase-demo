"use client";

import { createClient } from "@/lib/supabase/client";
import { logout } from "@/app/auth/actions";
import { useEffect, useState } from "react";

interface TestRow {
  id: number;
  created_at: string;
}

export default function Home() {
  const supabase = createClient();
  const [rows, setRows] = useState<TestRow[]>([]);
  const [idInput, setIdInput] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchRows = async () => {
    const { data, error } = await supabase
      .from("test")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Select 에러:", error);
      return;
    }
    setRows(data ?? []);
  };

  const insertRow = async () => {
    const id = Number(idInput);
    if (!idInput || isNaN(id)) {
      alert("유효한 숫자 ID를 입력하세요.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from("test")
      .insert({ id, created_at: new Date().toISOString() })
      .select();

    if (error) {
      console.error("Insert 에러:", error);
      alert(`Insert 실패: ${error.message}`);
    } else {
      console.log("Insert 성공:", data);
      setIdInput("");
      fetchRows();
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRows();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-8 font-sans dark:bg-black dark:text-white">
      <div className="flex w-full max-w-[400px] items-center justify-between">
        <h1 className="text-2xl font-bold">Supabase Insert / Select 예제</h1>
        <form action={logout}>
          <button
            type="submit"
            className="rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            Logout
          </button>
        </form>
      </div>

      {/* Insert */}
      <div className="flex items-center gap-3">
        <input
          type="number"
          placeholder="ID (int8)"
          value={idInput}
          onChange={(e) => setIdInput(e.target.value)}
          className="rounded border px-3 py-2 text-black"
        />
        <button
          onClick={insertRow}
          disabled={loading}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "저장 중..." : "Insert"}
        </button>
        <button
          onClick={fetchRows}
          className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-700"
        >
          Refresh
        </button>
      </div>

      {/* Select 결과 테이블 */}
      <table className="min-w-[400px] border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-800">
            <th className="border border-gray-300 px-4 py-2">id (int8)</th>
            <th className="border border-gray-300 px-4 py-2">created_at</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={2} className="border border-gray-300 px-4 py-2 text-center text-gray-500">
                데이터가 없습니다.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-100 dark:hover:bg-gray-900">
                <td className="border border-gray-300 px-4 py-2 text-center">{row.id}</td>
                <td className="border border-gray-300 px-4 py-2 text-center">
                  {new Date(row.created_at).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <p className="text-xs text-gray-500">총 {rows.length}건</p>
    </div>
  );
}
