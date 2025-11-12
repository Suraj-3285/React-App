import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import TodoItem from "./TodoItem";
import TodoInput from "./TodoInput";
import "./Todo.css";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "sample-task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    if (newTodo.trim() === "") return;
    setTodos((prev) => [...prev, { task: newTodo, id: uuidv4(), isDone: false }]);
    setNewTodo("");
  };

  let updateTodoValue = (e) => setNewTodo(e.target.value);

  let deleteTodo = (id) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));

  let markAsDone = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isDone: true } : t))
    );

  let markAllDone = () =>
    setTodos((prev) => prev.map((t) => ({ ...t, isDone: true })));

  return (
    <div className="todo-container">
      <h2>My Todo App</h2>

      <TodoInput
        newTodo={newTodo}
        onInputChange={updateTodoValue}
        onAdd={addNewTask}
      />

      <h4>Tasks Todo</h4>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onMarkDone={markAsDone}
          />
        ))}
      </ul>

      <div className="todo-footer">
        <button onClick={markAllDone}>Mark All Done</button>
      </div>
    </div>
  );
}