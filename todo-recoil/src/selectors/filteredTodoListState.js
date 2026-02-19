import { selector } from "recoil";
import { todoListState } from "../atoms/todoListState";
import { todoFilterState } from "../atoms/todoFilterState";

export const filteredTodoListState = selector({
  key: "filteredTodoListState",
  get: ({ get }) => {
    const todos = get(todoListState);
    const filter = get(todoFilterState);

    if (filter === "completed") return todos.filter((t) => t.isComplete);
    if (filter === "pending") return todos.filter((t) => !t.isComplete);
    return todos; // all
  },
});
