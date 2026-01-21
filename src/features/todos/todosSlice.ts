import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo } from '../../types/todo';
import { saveTodos } from '../../services/storage';

interface TodosState {
  todos: Todo[];
  lastDeletedTodo: Todo | null;
}

const initialState: TodosState = {
  todos: [],
  lastDeletedTodo: null,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setTodos: (state, action: PayloadAction<Todo[]>) => {
      state.todos = action.payload;
      saveTodos(action.payload);
    },
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.todos.push(action.payload);
      saveTodos(state.todos);
    },
    updateTodo: (state, action: PayloadAction<{ id: number; updates: Partial<Todo> }>) => {
      const todoId = action.payload.id;
      const updates = action.payload.updates;
      const index = state.todos.findIndex((todo) => todo.id === todoId);
      if (index !== -1) {
        state.todos[index] = { ...state.todos[index], ...updates };
        saveTodos(state.todos);
      }
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      const todoId = action.payload;
      const todo = state.todos.find((t) => t.id === todoId);
      if (todo) {
        state.lastDeletedTodo = todo;
        state.todos = state.todos.filter((t) => t.id !== todoId);
        saveTodos(state.todos);
      }
    },
    restoreTodo: (state) => {
      if (state.lastDeletedTodo) {
        state.todos.push(state.lastDeletedTodo);
        saveTodos(state.todos);
        state.lastDeletedTodo = null;
      }
    },
    clearLastDeletedTodo: (state) => {
      state.lastDeletedTodo = null;
    },
  },
});

export const {
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  restoreTodo,
  clearLastDeletedTodo,
} = todosSlice.actions;
export default todosSlice.reducer;

