import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>Пока нет задач</h3>
        <p>Добавьте первую задачу, чтобы начать работу!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <h2 className="todo-list-title">Ваши задачи</h2>
      <div className="todo-items">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default TodoList;
