import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoView } from "./todo-view";

describe("TodoView", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it("初期状態で空メッセージを表示する", () => {
    render(<TodoView />);
    expect(screen.getByText("Todoがありません")).toBeInTheDocument();
  });

  it("Todo を追加できる", async () => {
    const user = userEvent.setup();
    render(<TodoView />);

    const input = screen.getByPlaceholderText("新しいTodoを入力...");
    await user.type(input, "買い物に行く");
    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(screen.getByText("買い物に行く")).toBeInTheDocument();
    expect(screen.queryByText("Todoがありません")).not.toBeInTheDocument();
  });

  it("追加後に入力欄がクリアされる", async () => {
    const user = userEvent.setup();
    render(<TodoView />);

    const input = screen.getByPlaceholderText("新しいTodoを入力...");
    await user.type(input, "テスト");
    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(input).toHaveValue("");
  });

  it("空文字では追加されない", async () => {
    const user = userEvent.setup();
    render(<TodoView />);

    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(screen.getByText("Todoがありません")).toBeInTheDocument();
  });

  it("Todo の完了をトグルできる", async () => {
    const user = userEvent.setup();
    render(<TodoView />);

    const input = screen.getByPlaceholderText("新しいTodoを入力...");
    await user.type(input, "タスク1");
    await user.click(screen.getByRole("button", { name: "追加" }));

    const checkbox = screen.getByRole("checkbox", {
      name: "タスク1を完了にする",
    });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it("Todo を削除できる", async () => {
    const user = userEvent.setup();
    render(<TodoView />);

    const input = screen.getByPlaceholderText("新しいTodoを入力...");
    await user.type(input, "削除対象");
    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(screen.getByText("削除対象")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "削除対象を削除" }));

    expect(screen.queryByText("削除対象")).not.toBeInTheDocument();
    expect(screen.getByText("Todoがありません")).toBeInTheDocument();
  });

  it("localStorage にデータが永続化される", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<TodoView />);

    const input = screen.getByPlaceholderText("新しいTodoを入力...");
    await user.type(input, "永続化テスト");
    await user.click(screen.getByRole("button", { name: "追加" }));

    await waitFor(() => {
      const stored = localStorage.getItem("todos");
      expect(stored).not.toBeNull();
      const todos = JSON.parse(stored!);
      expect(todos).toHaveLength(1);
      expect(todos[0].title).toBe("永続化テスト");
    });

    unmount();

    render(<TodoView />);
    expect(screen.getByText("永続化テスト")).toBeInTheDocument();
  });
});
