"use client";

import TodoItem from "./TodoItem";

export default function TodoList({ todos, user }) {
  let filteredTodos;

  if (user.role === "admin") {
    filteredTodos = todos; // admin her şeyi görür
  } else {
    filteredTodos = todos.filter(
      (t) => t.ownerId === user.id && t.deleted === false
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} user={user} />
      ))}
    </div>
  );
}