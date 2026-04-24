import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Alert, TouchableOpacity, SafeAreaView, ScrollView, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const convertCelsiusToFahrenheit = () => {
    if (celsius === '') {
      Alert.alert('Erro', 'Por favor, insira um valor em Celsius.');
      return;
    }
    const c = parseFloat(celsius);
    if (isNaN(c)) {
      Alert.alert('Erro', 'Valor inválido para Celsius. Por favor, insira um número.');
      return;
    }
    const f = (c * 9/5) + 32;
    setFahrenheit(f.toFixed(2).toString());
  };

  const convertFahrenheitToCelsius = () => {
    if (fahrenheit === '') {
      Alert.alert('Erro', 'Por favor, insira um valor em Fahrenheit.');
      return;
    }
    const f = parseFloat(fahrenheit);
    if (isNaN(f)) {
      Alert.alert('Erro', 'Valor inválido para Fahrenheit. Por favor, insira um número.');
      return;
    }
    const c = (f - 32) * 5/9;
    setCelsius(c.toFixed(2).toString());
  };

  const clearFields = () => {
    setCelsius('');
    setFahrenheit('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.container}>
          <Text style={styles.title}>Conversor de Temperatura</Text>

          <View style={styles.conversionBlock}>
            <TextInput
              style={styles.input}
              placeholder="Celsius"
              keyboardType="numeric"
              value={celsius}
              onChangeText={setCelsius}
            />
            <TouchableOpacity style={styles.button} onPress={convertCelsiusToFahrenheit}>
              <Text style={styles.buttonText}>Converter para Fahrenheit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.conversionBlock}>
            <TextInput
              style={styles.input}
              placeholder="Fahrenheit"
              keyboardType="numeric"
              value={fahrenheit}
              onChangeText={setFahrenheit}
            />
            <TouchableOpacity style={styles.button} onPress={convertFahrenheitToCelsius}>
              <Text style={styles.buttonText}>Converter para Celsius</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={clearFields}>
            <Text style={styles.buttonText}>Limpar</Text>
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
    width: Platform.OS === 'web' ? '80%' : width * 0.9, // Ajuste para web e mobile
    maxWidth: 500, // Limite máximo para telas maiores
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: width * 0.07, // Tamanho de fonte responsivo
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  conversionBlock: {
    width: '100%',
    marginBottom: 20,
    flexDirection: Platform.OS === 'web' && width > 600 ? 'row' : 'column', // Em linha para web em telas maiores, coluna para mobile
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: Platform.OS === 'web' && width > 600 ? 1 : undefined, // Ocupa espaço disponível na web em telas maiores
    width: Platform.OS === 'web' && width > 600 ? undefined : '100%', // 100% para mobile e web em telas menores
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: Platform.OS === 'web' && width > 600 ? 0 : 10, // Espaçamento entre input e botão
    marginRight: Platform.OS === 'web' && width > 600 ? 10 : 0, // Espaçamento entre input e botão na web
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: Platform.OS === 'web' && width > 600 ? 'auto' : '100%', // Ajuste de largura para web e mobile
    minWidth: 120,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  clearButton: {
    backgroundColor: '#dc3545',
    marginTop: 20,
    width: '100%',
  },
});