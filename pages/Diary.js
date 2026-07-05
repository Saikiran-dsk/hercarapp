import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Diary() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Diary Notes</Text>
      {/* Diary logic here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
});