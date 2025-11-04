import { useState } from 'react';
import type { Todo } from '../types/todo';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string, description: string) => void;
}

export const TodoItem = ({ todo, onDelete, onUpdate }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo._id, editTitle, editDescription);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="할 일 제목"
          className="edit-input"
          autoFocus
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="설명 (선택사항)"
          className="edit-textarea"
        />
        <div className="edit-actions">
          <button onClick={handleSave} className="btn-save">저장</button>
          <button onClick={handleCancel} className="btn-cancel">취소</button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-item">
      <div className="todo-content">
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.priority && (
            <span 
              className="todo-priority" 
              style={{ backgroundColor: getPriorityColor(todo.priority) }}
            >
              {todo.priority}
            </span>
          )}
        </div>
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        {todo.tags && todo.tags.length > 0 && (
          <div className="todo-tags">
            {todo.tags.map((tag, index) => (
              <span key={index} className="todo-tag">#{tag}</span>
            ))}
          </div>
        )}
        {todo.dueDate && (
          <p className="todo-due-date">마감일: {new Date(todo.dueDate).toLocaleDateString('ko-KR')}</p>
        )}
      </div>
      <div className="todo-actions">
        <button onClick={() => setIsEditing(true)} className="btn-edit">수정</button>
        <button onClick={() => onDelete(todo._id)} className="btn-delete">삭제</button>
      </div>
    </div>
  );
};

