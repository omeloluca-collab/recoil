import { useRecoilState } from "recoil";
import { todoListState } from "../atoms/todoListState";

export default function TodoItem({ todo }) {
  const [todos, setTodos] = useRecoilState(todoListState);

  function toggleComplete() {
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...t, isComplete: !t.isComplete } : t))
    );
  }

  function removeTodo() {
    setTodos(todos.filter((t) => t.id !== todo.id));
  }

  return (
    <li className="item">
      <div className="item-left">
        <input
          type="checkbox"
          checked={todo.isComplete}
          onChange={toggleComplete}
          className="checkbox"
        />
        <span className={`text ${todo.isComplete ? "done" : ""}`}>{todo.text}</span>
      </div>

      <button onClick={removeTodo} className="btn btn-danger">
        Remover
      </button>
    </li>
  );
}
