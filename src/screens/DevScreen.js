// src/screens/DevScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import CharacterCard from '../components/CharacterCard';
import CharacterModal from '../components/CharacterModal';
import BackgroundGradient from '../components/BackgroundGradient';
import { devChars } from '../data/epicsData';

const DevScreen = () => {
  const [selectedChar, setSelectedChar] = useState(null);

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <Text style={styles.title}>🌸 देव-देवी</Text>
        <Text style={styles.subtitle}>हिन्दू धर्म के प्रमुख देवता एवं देवियाँ</Text>

        <FlatList
          data={devChars || []}                    // ← Safety added
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <CharacterCard character={item} onPress={setSelectedChar} />
          )}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>देवता लोड हो रहे हैं...</Text>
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
    fontSize: 26, 
    color: '#FFD600', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    marginBottom: 8 
  },
  subtitle: { 
    color: '#FFECB3', 
    textAlign: 'center', 
    marginBottom: 20, 
    fontSize: 15 
  },
  row: { justifyContent: 'space-between' },
  list: { paddingBottom: 30 },
  emptyText: {
    color: '#FFECB3',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});

export default DevScreen;