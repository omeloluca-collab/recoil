import { useRecoilState } from "recoil";
import { todoFilterState } from "../atoms/todoFilterState";

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(todoFilterState);

  return (
    <div className="filters">
      <button
        className={`btn btn-filter ${filter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        Todas
      </button>
      <button
        className={`btn btn-filter ${filter === "completed" ? "active" : ""}`}
        onClick={() => setFilter("completed")}
      >
        Concluídas
      </button>
      <button
        className={`btn btn-filter ${filter === "pending" ? "active" : ""}`}
        onClick={() => setFilter("pending")}
      >
        Pendentes
      </button>
    </div>
  );
}
