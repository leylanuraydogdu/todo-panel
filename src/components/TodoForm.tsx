"use client";

import { useState } from "react";
import { useTodos } from "@/src/contexts/TodoContext";
import { useAuth } from "@/src/contexts/AuthContext";

export default function TodoForm() {
  const { dispatch, state: todoState } = useTodos();
  const { state: authState } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Kullanıcı normal user değilse form gösterilmez
  if (authState.user.role !== "user") {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTodo = {
      id: Date.now(), // benzersiz id
      title,
      description,
      ownerId: authState.user.id,
      deleted: false,
    };

    dispatch({ type: "ADD_TODO", payload: newTodo });

    // Formu temizle
    setTitle("");
    setDescription("");

    alert("Yeni todo başarıyla eklendi!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border p-4 rounded shadow mb-6 bg-white"
    >
      <h2 className="text-xl font-bold mb-4">Yeni Todo Ekle</h2>

      <input
        type="text"
        placeholder="Başlık"
        className="border p-2 w-full rounded mb-3"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Açıklama"
        className="border p-2 w-full rounded mb-3"
        rows={3}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button
        type="submit"
        className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
      >
        Ekle
      </button>
    </form>
  );
}