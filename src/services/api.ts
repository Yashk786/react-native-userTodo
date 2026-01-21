import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { User } from '../types/user';
import { Todo } from '../types/todo';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const fetchUsers = async (page: number, limit: number): Promise<User[]> => {
  const response = await api.get<User[]>('/users');
  const allUsers = response.data;
  const start = (page - 1) * limit;
  const end = start + limit;
  return allUsers.slice(start, end);
};

export const fetchUserTodos = async (userId: number): Promise<Todo[]> => {
  const response = await api.get<Todo[]>(`/users/${userId}/todos`);
  return response.data;
};

export default api;

