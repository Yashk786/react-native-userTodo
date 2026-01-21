import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Progress from 'react-native-progress';
import { RootState, AppDispatch } from '../../app/store';
import {
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  restoreTodo,
  clearLastDeletedTodo,
} from './todosSlice';
import { loadTodos } from '../../services/storage';
import { fetchUserTodos } from '../../services/api';
import { Todo } from '../../types/todo';
import TodoItem from './components/TodoItem';
import Loader from '../../components/Loader';

function TodosScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { todos, lastDeletedTodo } = useSelector(
    (state: RootState) => state.todos
  );
  const { users } = useSelector((state: RootState) => state.users);

  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadTodosData() {
      setLoading(true);
      try {
        const savedTodos = await loadTodos();
        if (savedTodos.length > 0) {
          dispatch(setTodos(savedTodos));
        } else if (users.length > 0) {
          const firstUserId = users[0].id;
          const apiTodos = await fetchUserTodos(firstUserId);
          dispatch(setTodos(apiTodos));
        }
      } catch (error) {
        console.error('Error loading todos:', error);
      } finally {
        setLoading(false);
      }
    }
    loadTodosData();
  }, [dispatch, users]);

  const getProgress = () => {
    if (todos.length === 0) return 0;
    const completed = todos.filter((t) => t.completed).length;
    return completed / todos.length;
  };

  const getNextId = () => {
    if (todos.length === 0) return 1;
    return Math.max(...todos.map((t) => t.id)) + 1;
  };

  const progress = getProgress();
  const nextId = getNextId();

  const handleAddTodo = () => {
    const title = newTodoTitle.trim();
    if (title) {
      const userId = users[0]?.id || 1;
      const newTodo: Todo = {
        id: nextId,
        userId: userId,
        title: title,
        completed: false,
      };
      dispatch(addTodo(newTodo));
      setNewTodoTitle('');
    }
  };

  const handleToggleTodo = useCallback((id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      dispatch(updateTodo({
        id,
        updates: { completed: !todo.completed },
      }));
    }
  }, [todos, dispatch]);

  const handleDeleteTodo = useCallback((id: number) => {
    dispatch(deleteTodo(id));
  }, [dispatch]);

  const handleRestoreTodo = useCallback(() => {
    dispatch(restoreTodo());
  }, [dispatch]);

  const handleClearUndo = useCallback(() => {
    dispatch(clearLastDeletedTodo());
  }, [dispatch]);

  const renderTodoItem = useCallback(({ item }: { item: Todo }) => {
    return (
      <TodoItem
        todo={item}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
      />
    );
  }, [handleToggleTodo, handleDeleteTodo]);

  if (loading) {
    return <Loader />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Todos</Text>
        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>
              {Math.round(progress * 100)}% Complete
            </Text>
            <Text style={styles.progressCount}>
              {todos.filter((todo) => todo.completed).length} / {todos.length}
            </Text>
          </View>
          <Progress.Bar
            progress={progress}
            width={Dimensions.get('window').width - 72}
            height={10}
            color="#10B981"
            unfilledColor="#E5E7EB"
            borderWidth={0}
            borderRadius={5}
            animated={true}
          />
        </View>
      </View>

      {lastDeletedTodo && (
        <View style={styles.undoContainer}>
          <Text style={styles.undoIcon}>🗑️</Text>
          <View style={styles.undoContent}>
            <Text style={styles.undoText} numberOfLines={1}>
              "{lastDeletedTodo.title}" deleted
            </Text>
            <View style={styles.undoButtons}>
              <TouchableOpacity
                style={styles.undoButton}
                onPress={handleRestoreTodo}
                activeOpacity={0.7}
              >
                <Text style={styles.undoButtonText}>Undo</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dismissButton}
                onPress={handleClearUndo}
                activeOpacity={0.7}
              >
                <Text style={styles.dismissButtonText}>×</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new todo..."
          placeholderTextColor="#9CA3AF"
          value={newTodoTitle}
          onChangeText={setNewTodoTitle}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.addButton, !newTodoTitle.trim() && styles.addButtonDisabled]}
          onPress={handleAddTodo}
          disabled={!newTodoTitle.trim()}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No todos yet. Add one above!</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderBottomWidth: 0,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  progressContainer: {
    width: '100%',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressText: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '600',
  },
  progressCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  undoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    padding: 14,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  undoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  undoContent: {
    flex: 1,
  },
  undoText: {
    fontSize: 14,
    color: '#92400E',
    marginBottom: 8,
    fontWeight: '500',
  },
  undoButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  undoButton: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 10,
  },
  undoButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  dismissButton: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: '#F59E0B',
  },
  dismissButtonText: {
    color: '#92400E',
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0,
  },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 0,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginRight: 10,
    backgroundColor: '#F3F4F6',
    fontSize: 15,
    color: '#111827',
  },
  addButton: {
    backgroundColor: '#6366F1',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  addButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '300',
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 20,
  },
  emptyContainer: {
    padding: 60,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

export default TodosScreen;

