"use client";

import { useParams, useRouter } from "next/navigation";
import { useTodos } from "@/src/contexts/TodoContext";
import { useAuth } from "@/src/contexts/AuthContext";
import { useState, useEffect } from "react";

export default function EditTodoPage() {
  const params = useParams();
  const router = useRouter();

  const { state: todoState, dispatch } = useTodos();
  const { state: authState } = useAuth();

  const todoId = Number(params.id);

  const todo = todoState.todos.find((t) => t.id === todoId);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Eğer todo yoksa /todos sayfasına yönlendir
  useEffect(() => {
    if (!todo) router.push("/todos");
  }, [todo, router]);

  // İlk değerleri forma yükle
  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description);
    }
  }, [todo]);

  if (!authState.isAuthenticated) {
    router.push("/login");
    return null;
  }

  // Yetki kontrolü: admin her şeyi düzenleyebilir, user sadece kendi todo’sunu
  const canEdit =
    authState.user.role === "admin" ||
    todo?.ownerId === authState.user.id;

  if (!canEdit) {
    router.push("/todos");
    return null;
  }

  const handleSave = (e) => {
    e.preventDefault();

    dispatch({
      type: "EDIT_TODO",
      payload: {
        id: todo.id,
        title,
        description,
      },
    });

    alert("Başarıyla güncellendi!");
    router.push("/todos");
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Todo Düzenle</h1>

      <form onSubmit={handleSave} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Başlık"
          className="border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Açıklama"
          className="border p-2 rounded"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Kaydet
        </button>
      </form>
    </div>
  );
}