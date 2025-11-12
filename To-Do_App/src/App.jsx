import { useState } from "react";

import TodoList from "./TodoList";

export default function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>My Todo App</h2>
      <TodoList />
    </div>
  );
}
