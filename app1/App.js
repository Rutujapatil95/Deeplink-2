import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Linking,
  StyleSheet,
  Pressable,
} from 'react-native';

export default function App() {
  const appUrl = 'app2://open';

  const openApp2 = async () => {
    try {
      await Linking.openURL(appUrl);
    } catch (error) {
      console.error('Failed to open App2:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>App1 → Open App2</Text>

        <Pressable
          onPress={openApp2}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: pressed ? '#FF8C00AA' : '#FF8C00' },
          ]}
        >
          <Text style={styles.buttonText}>Open App2</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 30 },
  button: { paddingVertical: 16, paddingHorizontal: 40, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '500' },
});
