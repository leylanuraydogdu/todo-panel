"use client";

import { createContext, useReducer, useContext, useEffect } from "react";
import { todoReducer, todoInitialState } from "@/src/reducers/todoReducer";
import todosData from "@/src/data/todos.json";

const TodoContext = createContext(null);

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);

  // Uygulama ilk açıldığında JSON'daki todo'ları yükle
  useEffect(() => {
    dispatch({ type: "SET_TODOS", payload: todosData });
  }, []);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => useContext(TodoContext);