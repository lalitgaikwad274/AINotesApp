import firebaseApp from "./firebaseConfig"; // Import the Firebase app

import React, { useState } from "react";
import { View, Text, Button, Image } from "react-native";
import { launchImageLibrary } from "react-native-image-picker";
import ml from "@react-native-firebase/ml";
import { NativeModules } from 'react-native';

const { TextDetectionModule } = NativeModules;
const TextRecognition = () => {
  const [imageUri, setImageUri] = useState(null);
  const [recognizedText, setRecognizedText] = useState("");

  const selectImage = () => {
    launchImageLibrary({ mediaType: "photo" }, async (response) => {
      if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        setImageUri(uri);
        processImage(uri);
      }
    });
  };

  const processImage = async (uri) => {
    // // try {
    //   const result = await ml().cloudTextRecognizerProcessImage(uri);
    //   console.log("##### result", result)
    //   setRecognizedText(result.text);
    // // } catch (error) {
    // //   console.error("Text recognition error:", error);
    // // }
    console.log("Image URI:", uri);

    try {
      const result = await TextDetectionModule.recognizeImage(uri);
      console.log('Recognized Text:', result);
      // setRecognizedText(result);
    } catch (error) {
      console.error('Error detecting text:', error);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Select Image" onPress={selectImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={{ width: 300, height: 300, marginTop: 10 }} />}
      <Text style={{ marginTop: 10, fontWeight: "bold" }}>Recognized Text:</Text>
      <Text>{recognizedText || "No text recognized"}</Text>
    </View>
  );
};

export default TextRecognition;
