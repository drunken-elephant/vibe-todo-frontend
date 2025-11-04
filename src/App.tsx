import { useState, useEffect } from 'react';
import { TodoForm } from './components/TodoForm';
import { TodoItem } from './components/TodoItem';
import { todoApi } from './services/api';
import type { Todo, TodoInput } from './types/todo';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 초기 데이터 로드
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoApi.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '데이터를 불러오는데 실패했습니다');
      console.error('Error loading todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoInput: TodoInput) => {
    try {
      const newTodo = await todoApi.createTodo(todoInput);
      setTodos([newTodo, ...todos]);
    } catch (err) {
      alert(err instanceof Error ? err.message : '할 일 추가에 실패했습니다');
    }
  };

  const handleDeleteTodo = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    try {
      await todoApi.deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : '할 일 삭제에 실패했습니다');
    }
  };

  const handleUpdateTodo = async (id: string, title: string, description: string) => {
    try {
      const oldTodo = todos.find(todo => todo._id === id);
      if (!oldTodo) return;

      const updatedTodo = await todoApi.updateTodo(id, {
        title,
        description,
        priority: oldTodo.priority,
        dueDate: oldTodo.dueDate,
        tags: oldTodo.tags,
      });

      setTodos(todos.map(todo => todo._id === id ? updatedTodo : todo));
    } catch (err) {
      alert(err instanceof Error ? err.message : '할 일 수정에 실패했습니다');
    }
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">✨ Dr.Elephant의 Todo List</h1>
          <p className="app-subtitle">할 일을 관리하고 하루를 효율적으로!!</p>
        </header>

        <TodoForm onAdd={handleAddTodo} />

        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
            <button onClick={loadTodos} className="btn-retry">다시 시도</button>
          </div>
        )}

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>로딩 중...</p>
          </div>
        ) : (
          <div className="todos-container">
            {todos.length === 0 ? (
              <div className="empty-state">
                <p className="empty-icon">📝</p>
                <p className="empty-text">할 일이 없습니다</p>
                <p className="empty-subtext">위에서 새로운 할 일을 추가해보세요!</p>
              </div>
            ) : (
              <>
                <div className="todos-header">
                  <h2>할 일 목록</h2>
                  <span className="todos-count">{todos.length}개</span>
                </div>
                <div className="todos-list">
                  {todos.map(todo => (
                    <TodoItem
                      key={todo._id}
                      todo={todo}
                      onDelete={handleDeleteTodo}
                      onUpdate={handleUpdateTodo}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
