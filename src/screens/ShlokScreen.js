// src/screens/ShlokScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import BackgroundGradient from '../components/BackgroundGradient';
import { shloks } from '../data/epicsData';

const ShlokScreen = () => {
  const safeShloks = shloks || [];

  return (
    <BackgroundGradient>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.title}>📿 पवित्र श्लोक</Text>
        <Text style={styles.subtitle}>रामायण और महाभारत के अमर श्लोक</Text>

        {safeShloks.length > 0 ? (
          safeShloks.map((shlok, index) => (
            <View key={index} style={styles.shlokCard}>
              <Text style={styles.epicTag}>
                {shlok.epic === 'रामायण' ? '🏹 रामायण' : '⚔️ महाभारत'}
              </Text>
              <Text style={styles.shlokText}>
                {shlok.text || "श्लोक उपलब्ध नहीं है"}
              </Text>
              <Text style={styles.meaning}>
                {shlok.meaning || ""}
              </Text>
              <Text style={styles.source}>
                — {shlok.source || "अज्ञात"}
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>श्लोक लोड हो रहे हैं...</Text>
        )}
      </ScrollView>
    </BackgroundGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 15 },
  title: { 
    fontSize: 26, 
    color: '#FFD600', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    marginBottom: 8 
  },
  subtitle: { 
    color: '#FFECB3', 
    textAlign: 'center', 
    marginBottom: 25, 
    fontSize: 15 
  },
  shlokCard: {
    backgroundColor: '#2D1500',
    borderRadius: 20,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#FFD60044',
  },
  epicTag: { 
    color: '#FF6F00', 
    fontWeight: 'bold', 
    marginBottom: 12, 
    fontSize: 15 
  },
  shlokText: {
    fontSize: 17,
    color: '#FFD600',
    lineHeight: 26,
    textAlign: 'center',
    marginBottom: 12,
  },
  meaning: {
    fontSize: 15,
    color: '#FFECB3',
    lineHeight: 23,
    textAlign: 'center',
  },
  source: {
    color: '#E65100',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 13.5,
    fontWeight: '600',
  },
  emptyText: {
    color: '#FFECB3',
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
  },
});

export default ShlokScreen;