# 🕉️ Hindu App — Mahabharat, Ramayana, Devi & Shlok

A React Native mobile application dedicated to Hindu scripture, mythology, and devotion. Explore the epic characters of the Mahabharat and Ramayana, learn about the divine Devi forms, and discover sacred Shlokas — all in one beautiful app.

---

## 📱 Features

### ⚔️ Mahabharat Characters
- Detailed profiles of all major characters — Arjun, Karna, Draupadi, Bhishma, Duryodhan, Krishna, and more
- Character traits, roles in the epic, and key moments
- Family tree and relationships
- Famous quotes and dialogues

### 🏹 Ramayana Characters
- Profiles of Ram, Sita, Lakshman, Hanuman, Ravan, and all key figures
- Story arcs, virtues, and significance
- Valmiki Ramayana references

### 🌸 Devi — Divine Goddesses
- Profiles and stories of Durga, Kali, Saraswati, Lakshmi, Parvati, and more
- Nav Durga forms with descriptions and significance
- Festival connections (Navratri, Diwali, Saraswati Puja)

### 🙏 Shlok — Sacred Verses
- Bhagavad Gita shlokas with Hindi & English translation
- Hanuman Chalisa, Durga Saptashati, Ramcharitmanas excerpts
- Daily shlok notification feature
- Audio playback of shlokas (Sanskrit pronunciation)
- Bookmark and share your favourite shlokas

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile framework (iOS & Android) |
| React Navigation | Screen navigation and routing |
| Redux / Context API | State management |
| AsyncStorage | Local data persistence (bookmarks, preferences) |
| React Native Sound | Audio playback for shlokas |
| React Native Vector Icons | UI icons |

---

## 📂 Project Structure

```
HinduApp/
├── android/                  # Android native files
├── ios/                      # iOS native files
├── src/
│   ├── assets/
│   │   ├── images/           # Character images, deity illustrations
│   │   └── audio/            # Shlok audio files
│   ├── components/
│   │   ├── CharacterCard.jsx
│   │   ├── ShlokCard.jsx
│   │   └── DeviCard.jsx
│   ├── screens/
│   │   ├── HomeScreen.jsx
│   │   ├── MahabharatScreen.jsx
│   │   ├── RamayanaScreen.jsx
│   │   ├── DeviScreen.jsx
│   │   ├── ShlokScreen.jsx
│   │   └── CharacterDetailScreen.jsx
│   ├── data/
│   │   ├── mahabharat.js      # Characters data
│   │   ├── ramayana.js
│   │   ├── devi.js
│   │   └── shlok.js
│   ├── navigation/
│   │   └── AppNavigator.jsx
│   └── utils/
│       └── helpers.js
├── App.jsx
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)
- JDK 17+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/hindu-app.git

# Navigate into the project
cd hindu-app

# Install dependencies
npm install

# For iOS — install pods
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start Metro bundler
npx react-native start

# Run on Android
npx react-native run-android

# Run on iOS
npx react-native run-ios
```

---

## 📸 Screenshots

| Home | Mahabharat | Ramayana | Devi | Shlok |
|------|-----------|----------|------|-------|
| 🏠 | ⚔️ | 🏹 | 🌸 | 🙏 |

*(Add your app screenshots here)*

---

## 🗃️ Data Sources

- Mahabharat character data based on the original Sanskrit epic by Vyasa Muni
- Ramayana references from Valmiki Ramayana and Tulsidas's Ramcharitmanas
- Shlok translations sourced from classic commentaries (Swami Prabhupada, Adi Shankaracharya)
- Devi descriptions based on Devi Mahatmyam (Durga Saptashati)

---

## 🔮 Upcoming Features

- [ ] Daily Panchang (Hindu calendar)
- [ ] Aarti collection with audio
- [ ] Quiz — Test your knowledge of Hindu mythology
- [ ] Multiple language support (Hindi, Sanskrit, Tamil, Telugu)
- [ ] Dark / light theme toggle
- [ ] Offline mode for all content

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- Inspired by the timeless wisdom of Hindu scriptures
- Special thanks to all contributors who helped with data and translations
- ॐ नमः शिवाय — Om Namah Shivaya

---

> *"यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।*
> *अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥"*
>
> — Bhagavad Gita 4.7
