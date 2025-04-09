import { Button, Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { launchImageLibrary } from "react-native-image-picker";

import { NativeModules } from 'react-native';
const { ObjectDetection } = NativeModules;

const ObjectDetectionSize = () => {
    const [imageUri, setImageUri] = useState(null);
    const processObject = async (imageUri) => {
        try {
            const result = await ObjectDetection.detectObjectSize(imageUri);
            // setImageUri(result.imageWithBox);
            console.log("##### object ", result)
        } catch (error) {
            console.log("######eroor",error);
        }
    }

    const selectImage = () => {
        launchImageLibrary({ mediaType: "photo" }, async (response) => {
            if (response.assets && response.assets.length > 0) {
                const uri = response.assets[0].uri;
                setImageUri(uri);
                console.log("###### uri", uri)
                processObject(uri);
            }
        });
    };

    

    return (
        <View style={{ padding: 20 }}>
            <Button title="Select Image" onPress={selectImage} />
            {imageUri && <Image source={{ uri: imageUri }} style={{ width: 300, height: 300, marginTop: 10 }} />}
        </View>
    )
}

export default ObjectDetectionSize

const styles = StyleSheet.create({})

