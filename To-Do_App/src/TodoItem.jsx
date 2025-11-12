export default function TodoItem({ todo, onDelete, onMarkDone }) {
  return (
    <li className="todo-item">
      <span className={todo.isDone ? "done" : ""}>{todo.task}</span>
      <div>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
        <button onClick={() => onMarkDone(todo.id)}>Mark Done</button>
      </div>
    </li>
  );
}
