import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { Card, Button, Divider } from 'react-native-paper';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [result, setResult] = useState(null);

  const solveEquation = () => {
    const A = parseFloat(a);
    const B = parseFloat(b);
    const C = parseFloat(c);

    if (isNaN(A) || isNaN(B) || isNaN(C)) {
      setResult('Барлық коэффициенттерді дұрыс енгізіңіз');
      return;
    }

    if (A === 0) {
      setResult('a ≠ 0 болуы керек');
      return;
    }

    const D = B * B - 4 * A * C;

    if (D < 0) {
      setResult(D = ${D}\nНақты түбір жоқ);
    } else if (D === 0) {
      const x = (-B / (2 * A)).toFixed(2);
      setResult(D = ${D}\nx = ${x});
    } else {
      const x1 = ((-B + Math.sqrt(D)) / (2 * A)).toFixed(2);
      const x2 = ((-B - Math.sqrt(D)) / (2 * A)).toFixed(2);
      setResult(D = ${D}\nx₁ = ${x1}\nx₂ = ${x2});
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Квадрат теңдеуді шешу</Text>

      <Card style={styles.card}>
        <Text style={styles.formula}>ax² + bx + c = 0</Text>
        <Divider style={{ marginVertical: 10 }} />

        {/* Табличная разметка */}
        <View style={styles.table}>
          <View style={styles.row}>
            <Text style={styles.cellLabel}>a</Text>
            <TextInput
              style={styles.cellInput}
              keyboardType="numeric"
              value={a}
              onChangeText={setA}
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.cellLabel}>b</Text>
            <TextInput
              style={styles.cellInput}
              keyboardType="numeric"
              value={b}
              onChangeText={setB}
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.cellLabel}>c</Text>
            <TextInput
              style={styles.cellInput}
              keyboardType="numeric"
              value={c}
              onChangeText={setC}
            />
          </View>
        </View>

        <Button
          mode="contained"
          style={styles.button}
          onPress={solveEquation}
        >
          Шешу
        </Button>

        {result && (
          <Card style={styles.resultCard}>
            <Text style={styles.resultText}>{result}</Text>
          </Card>
        )}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    padding: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  card: {
    padding: 15,
  },
  formula: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
  },
  table: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cellLabel: {
    width: '20%',
    fontSize: 16,
    textAlign: 'center',
  },
  cellInput: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 6,
    backgroundColor: '#fff',
  },
  button: {
    marginTop: 10,
  },
  resultCard: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#dff9fb',
  },
  resultText: {
    fontSize: 16,
    textAlign: 'center',
  },
});
