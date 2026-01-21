import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { User } from '../../types/user';

type RootStackParamList = {
  Users: undefined;
  UserDetail: { user: User };
  Todos: undefined;
};

type UserDetailScreenRouteProp = {
  key: string;
  name: 'UserDetail';
  params: { user: User };
};

type UserDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'UserDetail'
>;

function UserDetailScreen() {
  const route = useRoute<UserDetailScreenRouteProp>();
  const navigation = useNavigation<UserDetailScreenNavigationProp>();
  const { user } = route.params;

  const handleViewTodos = () => {
    navigation.navigate('Todos');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>📧 Email</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>

        {user.phone && (
          <View style={styles.section}>
            <Text style={styles.label}>📱 Phone</Text>
            <Text style={styles.value}>{user.phone}</Text>
          </View>
        )}

        {user.website && (
          <View style={styles.section}>
            <Text style={styles.label}>🌐 Website</Text>
            <Text style={styles.value}>{user.website}</Text>
          </View>
        )}

        {user.address && (
          <View style={styles.section}>
            <Text style={styles.label}>📍 Address</Text>
            <Text style={styles.value}>
              {user.address.street}, {user.address.suite}
              {'\n'}
              {user.address.city}, {user.address.zipcode}
            </Text>
          </View>
        )}

        {user.company && (
          <View style={styles.section}>
            <Text style={styles.label}>🏢 Company</Text>
            <Text style={styles.value}>{user.company.name}</Text>
            {user.company.catchPhrase && (
              <Text style={styles.catchPhrase}>
                "{user.company.catchPhrase}"
              </Text>
            )}
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={handleViewTodos}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>View Todos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 16,
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    marginBottom: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
    color: '#6B7280',
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
  },
  catchPhrase: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 10,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#6366F1',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});

export default UserDetailScreen;

