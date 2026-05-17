import React from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

const CharacterModal = ({ visible, character, onClose }) => {
  if (!character) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>

        <View style={styles.modal}>

          {/* CLOSE BUTTON */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={onClose}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>

          {/* MAIN CONTENT */}
          <View style={styles.contentContainer}>

            {/* LEFT SIDE */}
            <View style={styles.leftSide}>

              {character.img ? (
                <Image
                  source={character.img}
                  style={styles.image}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.emoji}>
                  {character.emoji || '🕉️'}
                </Text>
              )}

              <Text style={styles.name}>
                {character.name}
              </Text>

              <Text style={styles.nameEn}>
                {character.nameEn}
              </Text>

              <Text style={styles.roleText}>
                {character.role}
              </Text>

            </View>

            {/* RIGHT SIDE */}
            <ScrollView
              style={styles.rightSide}
              showsVerticalScrollIndicator={false}
            >

              <Text style={styles.sectionTitle}>
                📖 विस्तृत परिचय
              </Text>

              <Text style={styles.text}>
                {character.fullDesc}
              </Text>

              <Text style={styles.sectionTitle}>
                👪 परिवार
              </Text>

              <Text style={styles.text}>
                {character.family}
              </Text>

              <Text style={styles.sectionTitle}>
                ⚔️ अस्त्र-शस्त्र
              </Text>

              <Text style={styles.text}>
                {character.weapons}
              </Text>

              <Text style={styles.sectionTitle}>
                ✨ गुण
              </Text>

              <View style={styles.tags}>
                {(character.virtues || []).map((v, i) => (
                  <Text key={i} style={styles.tag}>
                    {v}
                  </Text>
                ))}
              </View>

            </ScrollView>

          </View>

        </View>

      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26,10,0,0.95)',
    justifyContent: 'center',
    padding: 14,
  },

  modal: {
    flex: 1,
    backgroundColor: '#2D1500',
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FFD600',
    overflow: 'hidden',
    marginVertical: 30,
  },

  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  closeText: {
    fontSize: 24,
    color: '#FFD600',
    fontWeight: 'bold',
  },

  /* MAIN LAYOUT */
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
  },

  /* LEFT SIDE */
  leftSide: {
    width: '38%',
    backgroundColor: '#4E1800',
    padding: 16,
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: 520,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFD600',
    marginBottom: 16,
  },

  emoji: {
    fontSize: 100,
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    color: '#FFD600',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  nameEn: {
    fontSize: 14,
    color: '#FFE0B2',
    marginTop: 6,
    textAlign: 'center',
  },

  roleText: {
    fontSize: 14,
    color: '#FFCC80',
    marginTop: 14,
    lineHeight: 22,
    textAlign: 'center',
  },

  /* RIGHT SIDE */
  rightSide: {
    flex: 1,
    padding: 18,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FF6F00',
    marginBottom: 8,
    marginTop: 16,
  },

  text: {
    fontSize: 15,
    lineHeight: 24,
    color: '#FFECB3',
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },

  tag: {
    backgroundColor: '#7B2D00',
    color: '#FFECB3',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    fontSize: 13,
    marginRight: 8,
    marginBottom: 8,
  },

});

export default CharacterModal;