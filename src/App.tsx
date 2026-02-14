import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [minutes, setMinutes] = useState('1');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: any = null;

    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const startTimer = () => {
    setSecondsLeft(parseInt(minutes) * 60);
    setIsRunning(true);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(0);
  };

  const formatTime = () => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            secondsLeft === 0 && !isRunning ? '#d4edda' : '#121212',
        },
      ]}
    >
      <Text style={styles.title}>Focus Timer</Text>

      {!isRunning && (
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={minutes}
          onChangeText={setMinutes}
          placeholder="Enter minutes"
          placeholderTextColor="#999"
        />
      )}

      <Text style={styles.timer}>{formatTime()}</Text>

      {!isRunning ? (
        <Button title="Start" onPress={startTimer} />
      ) : (
        <Button title="Reset" onPress={resetTimer} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    color: 'white',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#555',
    padding: 10,
    width: 150,
    textAlign: 'center',
    marginBottom: 20,
    color: 'white',
  },
  timer: {
    fontSize: 48,
    color: 'white',
    marginBottom: 20,
  },
});
