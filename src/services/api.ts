import type { Todo, TodoInput, ApiResponse } from '../types/todo';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const todoApi = {
  // 모든 할 일 조회
  async getAllTodos(): Promise<Todo[]> {
    const response = await fetch(`${API_BASE_URL}/todos`);
    const data: ApiResponse<Todo[]> = await response.json();
    if (!data.success || !data.data) {
      throw new Error(data.message || '할 일을 불러오는데 실패했습니다');
    }
    return data.data;
  },

  // 특정 할 일 조회
  async getTodoById(id: string): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`);
    const data: ApiResponse<Todo> = await response.json();
    if (!data.success || !data.data) {
      throw new Error(data.message || '할 일을 찾을 수 없습니다');
    }
    return data.data;
  },

  // 할 일 생성
  async createTodo(todo: TodoInput): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    const data: ApiResponse<Todo> = await response.json();
    if (!data.success || !data.data) {
      throw new Error(data.message || '할 일 생성에 실패했습니다');
    }
    return data.data;
  },

  // 할 일 삭제
  async deleteTodo(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    const data: ApiResponse<Todo> = await response.json();
    if (!data.success) {
      throw new Error(data.message || '할 일 삭제에 실패했습니다');
    }
  },

  // 할 일 수정 (백엔드에 UPDATE 엔드포인트가 없으므로 삭제 후 재생성)
  async updateTodo(id: string, todo: TodoInput): Promise<Todo> {
    await this.deleteTodo(id);
    return await this.createTodo(todo);
  },
};

