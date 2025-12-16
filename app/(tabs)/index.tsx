import React, { useState } from 'react';
import { Button, Text, View } from 'react-native';

// A small component that shows a greeting message
const Greeting = (props: { name: string }) => {
  return (
    <Text style={{ fontSize: 18, color: '#0077b6', marginBottom: 10 }}>
      Hello, {props.name}! 👋
    </Text>
  );
};

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e0f7fa',
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#003366',
          marginBottom: 20,
        }}
      >
        React Native Basics 🌿
      </Text>

      {/* Using the Greeting component */}
      <Greeting name="Kamran" />

      {/* Showing how state works */}
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        You clicked {count} times
      </Text>

      <Button title="Click Me" onPress={() => setCount(count + 1)} />

      {/* Note about navigation */}
      <Text
        style={{
          marginTop: 20,
          fontSize: 16,
          color: '#555',
          textAlign: 'center',
        }}
      >
        React Navigation helps move between screens like Home → Profile.{"\n"}
        We'll add that part later.
      </Text>
    </View>
  );
}
