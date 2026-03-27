import type { Route } from "./+types/home";
import { TodoView } from "~/features/todo/components/todo-view";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Todo App" },
    { name: "description", content: "シンプルなTodoアプリ" },
  ];
}

export default function Home() {
  return <TodoView />;
}
