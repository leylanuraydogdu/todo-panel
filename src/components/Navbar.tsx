"use client";

import { useAuth } from "@/src/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { state: authState, dispatch } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    router.push("/login");
  };

  if (!authState.isAuthenticated) return null;

  return (
    <nav className="w-full bg-gray-900 text-white p-4 flex justify-between items-center mb-6">
      <h1 className="text-lg font-bold">Todo Panel</h1>

      <div className="flex items-center gap-4">
        <span>{authState.user.name} ({authState.user.role})</span>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Çıkış Yap
        </button>
      </div>
    </nav>
  );
}