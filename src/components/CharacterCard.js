// src/components/CharacterCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const CharacterCard = ({ character, onPress }) => {
  if (!character) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(character)}
      activeOpacity={0.85}
    >
      <View style={styles.imageContainer}>

        {character.image ? (
          <Image
            source={character.image}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.emoji}>{character.emoji || '🕉️'}</Text>
        )}

        <View style={[
          styles.badge,
          character.badge === 'ramayan' ? styles.ramBadge :
          character.badge === 'mahabharat' ? styles.mahaBadge :
          styles.devBadge
        ]}>
          <Text style={styles.badgeText}>
            {character.badge === 'ramayan' ? 'रामायण' :
             character.badge === 'mahabharat' ? 'महाभारत' : 'देव'}
          </Text>
        </View>

        {character.tag && (
          <View style={[styles.tag, { backgroundColor: (character.color || '#FF6F00') + '99' }]}>
            <Text style={styles.tagText}>{character.tag}</Text>
          </View>
        )}

      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{character.name || 'नाम उपलब्ध नहीं'}</Text>
        <Text style={styles.nameEn}>{character.nameEn || ''}</Text>
        <Text style={styles.role} numberOfLines={1}>{character.role || ''}</Text>
        <Text style={styles.desc} numberOfLines={3}>
          {character.desc || 'विवरण उपलब्ध नहीं है।'}
        </Text>

        {character.virtues?.length > 0 && (
          <View style={styles.virtuesRow}>
            {character.virtues.slice(0, 3).map((v, i) => (
              <View key={i} style={[styles.virtue, { borderColor: character.color || '#FF6F00' }]}>
                <Text style={[styles.virtueText, { color: character.color || '#FF6F00' }]}>
                  {v}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2D1500',
    borderRadius: 18,
    margin: 6,
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#FFD60033',
    overflow: 'hidden',
    elevation: 5,
  },
  imageContainer: {
    height: 165,
    backgroundColor: '#4E1800',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  emoji: {
    fontSize: 72,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ramBadge: { backgroundColor: '#E65100' },
  mahaBadge: { backgroundColor: '#00695C' },
  devBadge: { backgroundColor: '#6A1B9A' },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  tag: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  info: {
    padding: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFECB3',
  },
  nameEn: {
    fontSize: 13,
    color: '#FFECB380',
    marginBottom: 4,
  },
  role: {
    fontSize: 13,
    color: '#FF6F00',
    marginBottom: 6,
    fontWeight: '600',
  },
  desc: {
    fontSize: 13,
    color: '#FFECB3',
    lineHeight: 19,
    opacity: 0.9,
    marginBottom: 10,
  },
  virtuesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  virtue: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  virtueText: {
    fontSize: 11,
    fontWeight: '600',
  },
});

export default CharacterCard;