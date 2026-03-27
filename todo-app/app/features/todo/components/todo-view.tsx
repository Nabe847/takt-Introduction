import { useEffect, useState } from "react";
import { loadTodos, saveTodos } from "../storage";
import type { Todo } from "../types";
import { TodoForm } from "./todo-form";
import { TodoList } from "./todo-list";

export function TodoView() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function handleAdd(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  }

  function handleToggle(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function handleDelete(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  return (
    <div className="mx-auto max-w-lg p-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Todo</h1>
      <div className="mb-6">
        <TodoForm onSubmit={handleAdd} />
      </div>
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}
