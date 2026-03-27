import { describe, it, expect, beforeEach } from "vitest";
import { loadTodos, saveTodos } from "./storage";
import type { Todo } from "./types";

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("loadTodos", () => {
    it("localStorage が空のとき空配列を返す", () => {
      const result = loadTodos();
      expect(result).toEqual([]);
    });

    it("保存済みの Todo を読み込む", () => {
      const todos: Todo[] = [
        { id: "1", title: "テスト", completed: false },
      ];
      localStorage.setItem("todos", JSON.stringify(todos));

      const result = loadTodos();
      expect(result).toEqual(todos);
    });

    it("不正な JSON のとき空配列を返す", () => {
      localStorage.setItem("todos", "invalid-json");

      const result = loadTodos();
      expect(result).toEqual([]);
    });

    it("配列でないデータのとき空配列を返す", () => {
      localStorage.setItem("todos", JSON.stringify({ key: "value" }));

      const result = loadTodos();
      expect(result).toEqual([]);
    });

    it("不正な要素をフィルタリングする", () => {
      const data = [
        { id: "1", title: "有効", completed: false },
        { id: 123, title: "idが数値", completed: false },
        { id: "3", title: "有効2", completed: true },
      ];
      localStorage.setItem("todos", JSON.stringify(data));

      const result = loadTodos();
      expect(result).toEqual([
        { id: "1", title: "有効", completed: false },
        { id: "3", title: "有効2", completed: true },
      ]);
    });
  });

  describe("saveTodos", () => {
    it("Todo を localStorage に保存する", () => {
      const todos: Todo[] = [
        { id: "1", title: "テスト", completed: false },
      ];

      saveTodos(todos);

      const stored = localStorage.getItem("todos");
      expect(JSON.parse(stored!)).toEqual(todos);
    });
  });
});
