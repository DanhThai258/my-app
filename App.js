import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, TextInput } from 'react-native'; // Bỏ SafeAreaView

const languages = [
  { name: 'C', uri: 'https://upload.wikimedia.org/wikipedia/commons/1/19/C_Logo.png' },
  { name: 'C++', uri: 'https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg' },
  { name: 'Java', uri: 'https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg' },
  { name: 'Python', uri: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg' },
  { name: 'JavaScript', uri: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png' },
  { name: 'Go', uri: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Go_Logo_Blue.svg' },
];

export default function App() {
  return (
    <View style={styles.safe}> {/* Đổi SafeAreaView thành View */}
      <View style={styles.container}>
        <Text style={styles.title}>Programming Languages</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          {languages.map((lang, idx) => (
            <View key={idx} style={styles.imageContainer}>
              <Image source={{ uri: lang.uri }} style={styles.image} />
            </View>
          ))}
        </ScrollView>
        <TextInput
          style={styles.input}
          placeholder="What is your favorite programming language from the list above?"
          placeholderTextColor="#888"
          multiline={true}
        />
        <StatusBar style="auto" />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 60,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 20,
    fontWeight: '400',
    marginBottom: 20,
    color: '#888',
    letterSpacing: 1,
    textAlign: 'center',
  },
  scrollView: {
    maxHeight: 130,
    width: '100%',
    marginBottom: 30,
  },
  scrollContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  imageContainer: {
    marginHorizontal: 10,
    backgroundColor: '#deb887',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    borderRadius: 8,
    backgroundColor: '#deb887',
  },
  input: {
    width: '90%',
    minHeight: 45,
    borderColor: '#bbb',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    fontSize: 15,
    marginTop: 10,
    textAlignVertical: 'center', 
  },
});