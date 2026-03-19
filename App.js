import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, TouchableOpacity } from 'react-native';
import * as Speech from 'expo-speech';



export default function App() {
  const [text, setText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');

  const languages = [
    { label: 'English', code: 'en-US' },
    { label: 'Finnish', code: 'fi-FI' },
    { label: 'Swedish', code: 'sv-SE' },
  ];


  const handleSpeak = () => {
    if (!text.trim()) return;
    Speech.speak(text, { language: selectedLanguage });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Type something here..."
        value={text}
        onChangeText={setText}
      />

      <View style={styles.languageContainer}>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.languageButton,
              selectedLanguage === lang.code && styles.languageButtonSelected
            ]}
            onPress={() => setSelectedLanguage(lang.code)}
          >
            <Text style={styles.languageText}>{lang.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="SAY IT" onPress={handleSpeak} color="#8654b5" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 250 },
  input: {
    borderWidth: 1, borderColor: '#c491f4', padding: 10,
    marginBottom: 20, fontSize: 18, borderRadius: 5,
  },
  languageContainer: { flexDirection: 'row', marginBottom: 20 },
  languageButton: {
    flex: 1, padding: 10, marginHorizontal: 5,
    borderWidth: 1, borderColor: '#ccc', borderRadius: 5,
    alignItems: 'center',
  },
  languageButtonSelected: { backgroundColor: '#c491f4' },
  languageText: { color: '#000' },
});