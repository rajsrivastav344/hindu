// src/components/BackgroundGradient.js
import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const BackgroundGradient = ({ children }) => {
  return (
    <LinearGradient
      colors={['#1A0A00', '#2D1500', '#1A0A00']}
      style={styles.gradient}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
});

export default BackgroundGradient;