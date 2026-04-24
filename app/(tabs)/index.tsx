import React, { useState } from 'react';
import { Alert, Dimensions, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [celsius, setCelsius] = useState<string>('');
  const [fahrenheit, setFahrenheit] = useState<string>('');

  // Função para mostrar alertas que funcionam em Mobile e Web
  const showAlert = (title: string, message: string) => {
    if (Platform.OS === 'web') {
      alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const convertCelsiusToFahrenheit = (): void => {
    if (celsius.trim() === '') {
      showAlert('Erro', 'Por favor, insira um valor em Celsius.');
      return;
    }
    const c = parseFloat(celsius.replace(',', '.')); // Aceita vírgula ou ponto
    if (isNaN(c)) {
      showAlert('Erro', 'Valor inválido para Celsius. Por favor, insira um número.');
      return;
    }
    const f = (c * 9/5) + 32;
    setFahrenheit(f.toFixed(2).toString());
  };

  const convertFahrenheitToCelsius = (): void => {
    if (fahrenheit.trim() === '') {
      showAlert('Erro', 'Por favor, insira um valor em Fahrenheit.');
      return;
    }
    const f = parseFloat(fahrenheit.replace(',', '.')); // Aceita vírgula ou ponto
    if (isNaN(f)) {
      showAlert('Erro', 'Valor inválido para Fahrenheit. Por favor, insira um número.');
      return;
    }
    const c = (f - 32) * 5/9;
    setCelsius(c.toFixed(2).toString());
  };

  const clearFields = (): void => {
    setCelsius('');
    setFahrenheit('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.container}>
          <Text style={styles.title}>Conversor de Temperatura</Text>

          <TextInput
            style={styles.input}
            placeholder="Celsius (°C)"
            keyboardType="numeric"
            value={celsius}
            onChangeText={setCelsius}
          />
          <TouchableOpacity style={styles.button} onPress={convertCelsiusToFahrenheit}>
            <Text style={styles.buttonText}>Converter para Fahrenheit</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Fahrenheit (°F)"
            keyboardType="numeric"
            value={fahrenheit}
            onChangeText={setFahrenheit}
          />
          <TouchableOpacity style={styles.button} onPress={convertFahrenheitToCelsius}>
            <Text style={styles.buttonText}>Converter para Celsius</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={clearFields}>
            <Text style={styles.buttonText}>Limpar Campos</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  container: {
    width: Platform.OS === 'web' ? '80%' : width * 0.9,
    maxWidth: 500,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 55,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: '#fafafa',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  clearButton: {
    backgroundColor: '#dc3545',
    marginTop: 10,
    marginBottom: 0,
  },
});
