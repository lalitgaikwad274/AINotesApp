import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import GameScreen from './src/GameScreen';
import HomeScreen from './src/Assets/HomeScreen';
import BallBounce from './src/BallBounce';
import TextRecognition from './src/TextRecognition';
import ObjectDetectionSize from './src/ObjectDetectionSize';

const Stack = createStackNavigator();

export default function App() {
  

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
        <Stack.Screen name="BallBounce" component={BallBounce} />
        <Stack.Screen name="ObjectDetection" component={ObjectDetectionSize} />
        <Stack.Screen name="TextRecognition" component={TextRecognition} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
