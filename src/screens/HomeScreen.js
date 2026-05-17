// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import BackgroundGradient from '../components/BackgroundGradient';
import { shloks } from '../data/epicsData';

const HomeScreen = ({ navigation }) => {
  return (
    <BackgroundGradient>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.omSymbol}>ॐ</Text>

        <Text style={styles.title}>रामायण और महाभारत</Text>
        <Text style={styles.subtitle}>सनातन हिन्दू धर्म की अमर कथा</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>९०+</Text>
            <Text style={styles.statLabel}>पात्र</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>२</Text>
            <Text style={styles.statLabel}>महाकाव्य</Text>
          </View>
        </View>

        <View style={styles.epicsContainer}>
          <TouchableOpacity 
            style={styles.epicCard} 
            onPress={() => navigation.navigate('रामायण')}
          >
            <Text style={styles.epicIcon}>🏹</Text>
            <Text style={styles.epicName}>रामायण</Text>
            <Text style={styles.epicDesc}>४०+ प्रमुख पात्र</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.epicCard} 
            onPress={() => navigation.navigate('महाभारत')}
          >
            <Text style={styles.epicIcon}>⚔️</Text>
            <Text style={styles.epicName}>महाभारत</Text>
            <Text style={styles.epicDesc}>५०+ प्रमुख पात्र</Text>
          </TouchableOpacity>
        </View>

        {/* Safe Shlok Display */}
        {shloks && shloks.length > 0 && (
          <View style={styles.shlokCard}>
            <Text style={styles.shlokTag}>भगवद्गीता</Text>
            <Text style={styles.shlokText}>
              {shloks[1]?.text || shloks[0]?.text || "श्लोक लोड हो रहा है..."}
            </Text>
            <Text style={styles.shlokMeaning}>
              {shloks[1]?.meaning || shloks[0]?.meaning || ""}
            </Text>
            <Text style={styles.source}>
              — {shloks[1]?.source || shloks[0]?.source || ""}
            </Text>
          </View>
        )}
      </ScrollView>
    </BackgroundGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 40 },
  omSymbol: {
    fontSize: 80,
    textAlign: 'center',
    color: '#FFD600',
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD600',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFECB3',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  statBox: {
    backgroundColor: '#4E1800',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFD60033',
  },
  statNumber: { fontSize: 28, color: '#FF6F00', fontWeight: 'bold' },
  statLabel: { color: '#FFECB3', fontSize: 13, marginTop: 4 },
  epicsContainer: { flexDirection: 'row', gap: 12, marginBottom: 30 },
  epicCard: {
    flex: 1,
    backgroundColor: '#2D1500',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFD60033',
  },
  epicIcon: { fontSize: 48, marginBottom: 12 },
  epicName: { fontSize: 20, color: '#FFECB3', fontWeight: 'bold' },
  epicDesc: { color: '#FF6F00', textAlign: 'center', marginTop: 6, fontSize: 13 },
  shlokCard: {
    backgroundColor: '#1A0A00',
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFD60044',
  },
  shlokTag: { color: '#E65100', fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  shlokText: {
    fontSize: 17,
    color: '#FFD600',
    lineHeight: 26,
    textAlign: 'center',
  },
  shlokMeaning: {
    fontSize: 15,
    color: '#FFECB3',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
  source: {
    color: '#FF6F00',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 13,
  },
});

export default HomeScreen;