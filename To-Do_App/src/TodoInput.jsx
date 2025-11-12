export default function TodoInput({ newTodo, onInputChange, onAdd }) {
  return (
    <div className="todo-input">
      <input
        placeholder="Add a task..."
        value={newTodo}
        onChange={onInputChange}
      />
      <button onClick={onAdd}>Add</button>
    </div>
  );
}
