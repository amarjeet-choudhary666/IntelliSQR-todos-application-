import api from './index';

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export const todoAPI = {
  getTodos: async (): Promise<Todo[]> => {
    const response = await api.get('/todos');
    return response.data.data;
  },
  createTodo: async (data: { title: string; description?: string }): Promise<Todo> => {
    const response = await api.post('/todos', data);
    return response.data.data;
  },
  updateTodo: async (id: string, data: Partial<{ title: string; description?: string; completed: boolean }>): Promise<Todo> => {
    const response = await api.put(`/todos/${id}`, data);
    return response.data.data;
  },
  deleteTodo: async (id: string): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },
  toggleTodo: async (id: string): Promise<Todo> => {
    const response = await api.patch(`/todos/${id}/toggle`);
    return response.data.data;
  },
};