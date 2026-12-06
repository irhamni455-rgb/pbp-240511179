export default function TodoStats({ tasks }) {
  const remainingCount = tasks.filter((task) => !task.completed).length;

  return (
    <p className="todo-stats">
      {remainingCount} tugas belum selesai
    </p>
  );
}