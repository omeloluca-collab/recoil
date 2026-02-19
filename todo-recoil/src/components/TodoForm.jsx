import { useState } from "react";
import { useRecoilState } from "recoil";
import { todoListState } from "../atoms/todoListState";

function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return String(Date.now() + Math.random());
}

export default function TodoForm() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useRecoilState(todoListState);

  function handleSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;

    setTodos([...todos, { id: makeId(), text: value, isComplete: false }]);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite uma tarefa..."
        className="input"
      />
      <button type="submit" className="btn btn-primary">
        Adicionar
      </button>
    </form>
  );
}
