import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useRef, useState } from 'react';

const Screens = [
    { screenName: "Home", navigationRoute: "Home" },
    { screenName: "Game", navigationRoute: "Game" },
    { screenName: "BallBounce", navigationRoute: "BallBounce" },
    { screenName: "ObjectDetection", navigationRoute: "ObjectDetection" },
    { screenName: "TextRecognition", navigationRoute: "TextRecognition" },
];

const HomeScreen = ({ navigation }) => {
    const [slectedIndex, setSelectedIndex] = useState(0)
    const flatListRef = useRef(null);

    const renderScreen = ({ item }) => {
        return (
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate(item.navigationRoute)}
            >
                <Text style={styles.buttonText}>{item.screenName}</Text>
            </TouchableOpacity>
        );
    };
    const handleScroll = (event) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const itemwidth = 300; // Adjust based on your item height
        const newIndex = Math.floor(scrollPosition / itemwidth);
    console.log("###### newIndex", newIndex)
        if (newIndex !== slectedIndex) {
            setSelectedIndex(newIndex);
          flatListRef.current?.scrollToIndex({
            index: newIndex,
            animated: true,
            viewPosition: 0.5, // Center item in view
          });
        }
      };
    let arrayData = [1,2,3,4,5]
    return (
        <View style={styles.container}>
            {/* <FlatList
                data={Screens}
                renderItem={renderScreen}
                keyExtractor={(item) => item.screenName}
            /> */}
            <View style={{ height: 100, margin: 10, backgroundColor: 'pink', borderRadius: 20 }}>
                <FlatList
                    horizontal={true}
                    keyExtractor={(item, index) => index.toString()}
                    data={arrayData}
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={handleScroll}
                    renderItem={(item) => {
                        return (
                            <View style={{ height: 50, width: 300, margin: 20, backgroundColor: 'red', borderRadius: 10, }}>
                            </View>
                        )
                    }}
                />
                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: "center", marginHorizontal: 30 }}>
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', }}>
                        {
                            arrayData.map((item, index) => {
                                return (
                                    <View style={{ alignSelf: 'center', backgroundColor: index == slectedIndex ? 'black' : "grey", height: index == slectedIndex ? 8 : 5, width: index == slectedIndex ? 8 : 5, marginHorizontal: 5, borderRadius: 5 }}>
                                    </View>
                                )
                            })
                        }
                    </View>
                    <Text>
                        {'view all offers'}
                    </Text>
                </View>


            </View>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    button: {
        backgroundColor: 'red',
        padding: 12,
        margin: 10,
        borderRadius: 20,
        alignItems: "center",
        width: 200
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold"
    }
});
