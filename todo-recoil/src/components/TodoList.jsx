import { useRecoilValue } from "recoil";
import { filteredTodoListState } from "../selectors/filteredTodoListState";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const filteredTodos = useRecoilValue(filteredTodoListState);

  if (filteredTodos.length === 0) {
    return <p className="empty">Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="list">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
