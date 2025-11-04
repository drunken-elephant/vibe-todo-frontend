import { useState } from 'react';
import type { TodoInput } from '../types/todo';
import './TodoForm.css';

interface TodoFormProps {
  onAdd: (todo: TodoInput) => void;
}

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [dueDate, setDueDate] = useState('');
  const [tags, setTags] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    const newTodo: TodoInput = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
      tags: tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : undefined,
    };

    onAdd(newTodo);
    
    // 폼 초기화
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setTags('');
    setShowAdvanced(false);
  };

  return (
    <div className="todo-form-container">
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="form-main">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="새로운 할 일을 입력하세요..."
            className="form-input-title"
            required
          />
          <button type="submit" className="btn-add">추가</button>
        </div>

        <button 
          type="button" 
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="btn-toggle-advanced"
        >
          {showAdvanced ? '간단히 ▲' : '상세 입력 ▼'}
        </button>

        {showAdvanced && (
          <div className="form-advanced">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="설명 (선택사항)"
              className="form-textarea"
              rows={3}
            />

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="priority">우선순위</label>
                <select
                  id="priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
                  className="form-select"
                >
                  <option value="low">낮음</option>
                  <option value="medium">보통</option>
                  <option value="high">높음</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="dueDate">마감일</label>
                <input
                  id="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="tags">태그 (쉼표로 구분)</label>
              <input
                id="tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="예: 업무, 개인, 공부"
                className="form-input"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

