import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { fetchUsersAsync, resetUsers } from './usersSlice';
import { RootState, AppDispatch } from '../../app/store';
import { User } from '../../types/user';
import SearchBar from '../../components/SearchBar';
import Loader from '../../components/Loader';
import ErrorView from '../../components/ErrorView';

type RootStackParamList = {
  Users: undefined;
  UserDetail: { user: User };
  Todos: undefined;
};

type UsersScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Users'
>;

function UsersListScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<UsersScreenNavigationProp>();
  const { users, page, loading, error, hasMore } = useSelector(
    (state: RootState) => state.users
  );

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchUsersAsync(1));
  }, [dispatch]);

  const getFilteredUsers = () => {
    if (!searchQuery.trim()) {
      return users;
    }
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredUsers = getFilteredUsers();

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchUsersAsync(page + 1));
    }
  };

  const handleRefresh = () => {
    dispatch(resetUsers());
    dispatch(fetchUsersAsync(1));
  };

  const handleUserPress = (user: User) => {
    navigation.navigate('UserDetail', { user });
  };

  const renderUserItem = ({ item }: { item: User }) => {
    return (
      <TouchableOpacity
        style={styles.userItem}
        onPress={() => handleUserPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    );
  };

  if (loading && users.length === 0) {
    return <Loader />;
  }

  if (error && users.length === 0) {
    return (
      <ErrorView
        message={error}
        onRetry={() => dispatch(fetchUsersAsync(1))}
      />
    );
  }

  return (
    <View style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search users..."
      />
      <FlatList
        data={filteredUsers}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={handleRefresh} />
        }
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          loading && users.length > 0 ? (
            <View style={styles.footer}>
              <Loader />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {searchQuery ? 'No users found' : 'No users available'}
            </Text>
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
  listContent: {
    paddingBottom: 20,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
  },
  arrow: {
    fontSize: 24,
    color: '#D1D5DB',
    marginLeft: 12,
    fontWeight: '300',
  },
  footer: {
    padding: 24,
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

export default UsersListScreen;

