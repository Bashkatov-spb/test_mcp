import React, { useState } from 'react';
import './AddTodo.css';

function AddTodo({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <div className="input-container">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Добавить новую задачу..."
          className="add-todo-input"
          maxLength={200}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="add-todo-button"
        >
          <span className="button-icon">➕</span>
          <span className="button-text">Добавить</span>
        </button>
      </div>
      <div className="input-hint">
        Нажмите Enter для быстрого добавления
      </div>
    </form>
  );
}

export default AddTodo;
