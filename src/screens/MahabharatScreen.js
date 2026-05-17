// src/screens/MahabharatScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import CharacterCard from '../components/CharacterCard';
import CharacterModal from '../components/CharacterModal';
import BackgroundGradient from '../components/BackgroundGradient';
import { mahabharatChars } from '../data/epicsData';

const MahabharatScreen = () => {
  const [search, setSearch] = useState('');
  const [selectedChar, setSelectedChar] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { label: 'सभी', value: 'all' },
    { label: 'पाण्डव', value: 'पाण्डव' },
    { label: 'कौरव', value: 'कौरव' },
    { label: 'गुरु', value: 'गुरु' },
    { label: 'स्त्री', value: 'स्त्री' },
    { label: 'देव', value: 'देव' },
  ];

  // Safe filtering
  const filteredData = (mahabharatChars || []).filter(char => {
    const matchesSearch = 
      char.name?.toLowerCase().includes(search.toLowerCase()) ||
      char.nameEn?.toLowerCase().includes(search.toLowerCase());
    
    const matchesFilter = activeFilter === 'all' || char.tag === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <Text style={styles.title}>⚔️ महाभारत के पात्र</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="पात्र खोजें... (कृष्ण, अर्जुन, भीष्म...)"
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#aaa"
        />

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.filterScroll}
        >
          {filters.map((f) => (
            <TouchableOpacity
              key={f.value}
              style={[
                styles.filterBtn, 
                activeFilter === f.value && styles.activeFilter
              ]}
              onPress={() => setActiveFilter(f.value)}
            >
              <Text style={[
                styles.filterText, 
                activeFilter === f.value && styles.activeFilterText
              ]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FlatList
          data={filteredData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <CharacterCard character={item} onPress={setSelectedChar} />
          )}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>कोई पात्र नहीं मिला</Text>
          }
        />

        <CharacterModal 
          visible={!!selectedChar} 
          character={selectedChar} 
          onClose={() => setSelectedChar(null)} 
        />
      </View>
    </BackgroundGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { 
    fontSize: 24, 
    color: '#FFD600', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    marginBottom: 15 
  },
  searchInput: {
    backgroundColor: '#2D1500',
    color: '#fff',
    padding: 14,
    borderRadius: 30,
    marginBottom: 12,
    fontSize: 16,
  },
  filterScroll: { marginBottom: 12 },
  filterBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    backgroundColor: '#2D1500',
    marginRight: 8,
    borderRadius: 20,
  },
  activeFilter: { backgroundColor: '#FF6F00' },
  filterText: { color: '#FFECB3' },
  activeFilterText: { color: '#fff', fontWeight: 'bold' },
  row: { justifyContent: 'space-between' },
  list: { paddingBottom: 30 },
  emptyText: {
    color: '#FFECB3',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});

export default MahabharatScreen;