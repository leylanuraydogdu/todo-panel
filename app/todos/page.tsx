"use client";

import { useAuth } from "@/src/contexts/AuthContext";
import { useTodos } from "@/src/contexts/TodoContext";
import TodoList from "@/src/components/TodoList";
import TodoForm from "@/src/components/TodoForm";   // ← ÖNEMLİ: TodoForm burada import edildi
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function TodosPage() {
  const { state: authState } = useAuth();
  const { state: todoState } = useTodos();
  const router = useRouter();

  // Eğer kullanıcı login değilse login sayfasına yönlendirilir
  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push("/login");
    }
  }, [authState.isAuthenticated, router]);

  if (!authState.isAuthenticated) return null;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Yapılacaklar</h1>

      {/* USER için yeni todo ekleme formu burada */}
      <TodoForm />

      {/* Todo listesi */}
      <TodoList todos={todoState.todos} user={authState.user} />
    </div>
  );
}