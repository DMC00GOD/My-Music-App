import React, { useState } from 'react';
import { TouchableOpacity, Text, View, StyleSheet, Platform } from 'react-native';

export default function MenuItem({ icon, label, onPress }) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      style={[styles.item, isPressed && styles.itemPressed]}
      activeOpacity={0.8}
    >
      <View style={styles.icon}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'web' ? 18 : 20,
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
    width: '100%',
  },
  itemPressed: {
    backgroundColor: '#cce5ff', // Highlight color
  },
  icon: {
    marginRight: 20,
  },
  label: {
    fontSize: 20, // Increased font size
    fontWeight: '500',
  },
});
