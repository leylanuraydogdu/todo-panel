"use client";

import { useTodos } from "@/src/contexts/TodoContext";
import { useRouter } from "next/navigation";

export default function TodoItem({ todo, user }) {
  const { dispatch } = useTodos();
  const router = useRouter();

  const handleDelete = () => {
    dispatch({ type: "DELETE_TODO", payload: todo.id });
  };

  const handleRestore = () => {
    dispatch({ type: "RESTORE_TODO", payload: todo.id });
  };

  return (
    <div className="border p-4 rounded shadow flex justify-between">
      <div>
        <h2 className="font-bold text-lg">{todo.title}</h2>
        <p className="text-gray-600">{todo.description}</p>

        {todo.deleted && (
          <p className="text-red-500 text-sm">Silinmiş</p>
        )}
      </div>

      <div className="flex gap-2 items-center">
        <button
          className="px-3 py-1 bg-yellow-500 text-white rounded"
          onClick={() => router.push(`/todos/${todo.id}`)}
        >
          Düzenle
        </button>

        {todo.deleted ? (
          <button
            className="px-3 py-1 bg-blue-500 text-white rounded"
            onClick={handleRestore}
          >
            Geri Al
          </button>
        ) : (
          <button
            className="px-3 py-1 bg-red-600 text-white rounded"
            onClick={handleDelete}
          >
            Sil
          </button>
        )}
      </div>
    </div>
  );
}