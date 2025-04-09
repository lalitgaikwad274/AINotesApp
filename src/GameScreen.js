import React, { useState, useEffect } from "react";
import { View, Text, Dimensions, StyleSheet, TouchableOpacity } from "react-native";
import { PanGestureHandler } from "react-native-gesture-handler";
import Animated, { withSequence, useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS, Easing } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const BALL_SIZE = 30;
const BASKET_WIDTH = 100;
const BASKET_HEIGHT = 20;

export default function GameScreen() {
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const basketX = useSharedValue(width / 2 - BASKET_WIDTH / 2);
  const ballY = useSharedValue(-BALL_SIZE);
  const [ballX, setBallX] = useState(Math.random() * (width - BALL_SIZE));
  const paddleX = useSharedValue(width / 2 - BASKET_WIDTH / 2);


  // Move Ball Down
  useEffect(() => {
    if (!gameOver) {
      const interval = setInterval(() => {
        ballY.value = withTiming(height, { duration: 4000 }, (finished) => {
          if (finished) {
            runOnJS(checkCollision)();
          }
        });
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [ballX, gameOver]);

  // Check Collision with Basket
  const checkCollision = () => {
    if (
      ballY.value >= height - 120 && // Near basket
      ballX >= basketX.value && // Within basket range
      ballX <= basketX.value + BASKET_WIDTH
    ) {
      runOnJS(setScore)((prev) => prev + 1);

      // Animate bounce up and then fall again
      // ballY.value = withSequence(
      //   withTiming(height - 150, { duration: 300, easing: Easing.out(Easing.ease) }), // Bounce Up
      //   withSpring(height - 120, { damping: 8, stiffness: 100 }, () => {
      //     runOnJS(resetBall)(); // Reset after bounce
      //   }) // Fall again
      // );
      ballY.value = withSequence(
        withTiming(height - 200, { duration: 500, easing: Easing.out(Easing.ease) }), // Move heart up
        withTiming(height - 120, { duration: 400 }), // Move down slightly
        withTiming(-BALL_SIZE, { duration: 500 }, () => {
          // runOnJS(resetBall)(); // Reset after bounce
        })
      );
    } else {
      runOnJS(setGameOver)(true);
    }
  };
  const animatedPaddleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: paddleX.value }],
  }));

  // Reset Ball Position
  const resetBall = () => {
    ballY.value = -BALL_SIZE; // Moves ball back to the top
  };

  // Move Basket
  const moveBasket = (direction) => {
    const newX = direction === "left" ? basketX.value - 50 : basketX.value + 50;
    if (newX >= 0 && newX <= width - BASKET_WIDTH) {
      basketX.value = withTiming(newX);
    }
  };

  // Reset Game After "Retry"
  const retryGame = () => {
    setScore(0);
    setGameOver(false);
    setBallX(Math.random() * (width - BALL_SIZE));
    ballY.value = -BALL_SIZE; // Reset ball to the top
  };

  return (
    <View style={styles.container}>
      <Text style={styles.score}>Score: {score}</Text>

      {!gameOver ? (
        <>
          <Animated.View style={[styles.ball, { left: ballX, top: ballY }]}>
            <Text style={styles.heart}>❤️</Text>
          </Animated.View>
          {/* <Animated.View style={[styles.basket, { left: basketX }]} /> */}
          <PanGestureHandler
            onGestureEvent={(event) => {
              paddleX.value = withTiming(Math.max(0, Math.min(width - BASKET_WIDTH, event.nativeEvent.translationX + width / 2 - BASKET_WIDTH / 2)));
            }}
          >
            <Animated.View style={[styles.paddle, animatedPaddleStyle]} />
          </PanGestureHandler>
          {/* <View style={styles.controls}>
            <TouchableOpacity onPress={() => moveBasket("left")} style={styles.button}>
              <Text style={styles.buttonText}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => moveBasket("right")} style={styles.button}>
              <Text style={styles.buttonText}>→</Text>
            </TouchableOpacity>
          </View> */}
        </>
      ) : (
        <View style={styles.gameOverContainer}>
          <Text style={styles.gameOver}>Game Over! Final Score: {score}</Text>
          <TouchableOpacity onPress={retryGame} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#282c34" },
  score: { color: "white", fontSize: 24, position: "absolute", top: 50 },
  ball: { position: "absolute", width: BALL_SIZE, height: BALL_SIZE, borderRadius: BALL_SIZE / 2 },
  basket: { position: "absolute", bottom: 80, width: BASKET_WIDTH, height: BASKET_HEIGHT, backgroundColor: "yellow" },
  controls: { flexDirection: "row", position: "absolute", bottom: 20 },
  button: { margin: 10, padding: 20, backgroundColor: "blue", borderRadius: 10 },
  buttonText: { color: "white", fontSize: 24 },
  gameOverContainer: { alignItems: "center" },
  gameOver: { color: "white", fontSize: 24, textAlign: "center", marginBottom: 20 },
  retryButton: { backgroundColor: "green", padding: 15, borderRadius: 10 },
  retryText: { color: "white", fontSize: 20 }, gameOverContainer: { alignItems: "center" },
  gameOver: { color: "white", fontSize: 24, textAlign: "center", marginBottom: 20 },
  retryButton: { backgroundColor: "green", padding: 15, borderRadius: 10 },
  retryText: { color: "white", fontSize: 20 },
  heart: {
    fontSize: 20, // Adjust size if needed
    textAlign: "center",
    color: "white",
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  paddle: {
    width: BASKET_WIDTH,
    height: BASKET_HEIGHT,
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 80,
  },
});
