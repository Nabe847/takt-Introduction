import type { Todo } from "../types";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-gray-50">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 rounded border-gray-300"
        aria-label={`${todo.title}を完了にする`}
      />
      <span
        className={`flex-1 ${todo.completed ? "line-through text-gray-400" : "text-gray-900"}`}
      >
        {todo.title}
      </span>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-700 px-2 py-1 rounded text-sm"
        aria-label={`${todo.title}を削除`}
      >
        削除
      </button>
    </li>
  );
}
