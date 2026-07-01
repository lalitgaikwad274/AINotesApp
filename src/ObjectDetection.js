import React, { useEffect, useState } from "react";
import { View, Image, Text, TouchableOpacity } from "react-native";
import 'react-native-fetch-api'; // Fix for 'fetch' error in React Native

import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-react-native";
import * as cocoSsd from "@tensorflow-models/coco-ssd";

const ObjectDetection = () => {
  const [predictions, setPredictions] = useState([]);
  const [retry, setRetry] = useState(false)
  useEffect(() => {
    console.log("#### predictions 1")

    const runModel = async () => {
      try {
        console.log("Initializing TensorFlow...");
        await tf.ready(); // Ensure TensorFlow.js is ready
        console.log("TensorFlow.js is ready!");

        console.log("Loading COCO-SSD model...");
        const model = await cocoSsd.load();
        console.log("Model loaded successfully!");

        const imgElement = document.getElementById("image");
        const predictions = await model.detect(imgElement);

        setPredictions(predictions);
      } catch (error) {
        console.error("Error loading model:", error);
      }
      setRetry(false)
    };
    runModel();
  }, [retry]);

  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <Image id="image" source={require('./Assets/dog.jpg')} style={{ width: 300, height: 300 }} />
      {predictions.map((pred, index) => (
        <Text key={index}>{pred.class} - {Math.round(pred.score * 100)}%</Text>
      ))}
      <TouchableOpacity style={{ backgroundColor: 'red', margin: 20, borderRadius: 20, marginBottom: 100 }} onPress={() => setRetry(true)}>
        <Text style={{ padding: 12, color: 'white', textAlign: 'center' }}>retry</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ObjectDetection;
