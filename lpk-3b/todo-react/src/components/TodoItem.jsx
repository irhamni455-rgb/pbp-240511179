export default function TodoItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li className={`todo-item ${task.completed ? "is-done" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
      />
      <span className="todo-title">{task.title}</span>
      <button
        type="button"
        className="btn-delete"
        onClick={() => onDeleteTask(task.id)}
      >
        Hapus
      </button>
    </li>
  );
}