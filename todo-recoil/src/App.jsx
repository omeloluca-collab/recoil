import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="container">
      <div className="card">
        <h1>To-do List (Recoil)</h1>
        <p className="subtitle">Adicione, filtre, conclua e remova tarefas.</p>

        <TodoForm />
        <TodoFilters />
        <TodoList />
      </div>
    </div>
  );
}
