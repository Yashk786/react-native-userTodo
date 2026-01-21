import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

function Loader() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#6366F1" />
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  text: {
    marginTop: 12,
    fontSize: 15,
    color: '#6B7280',
  },
});

export default Loader;

