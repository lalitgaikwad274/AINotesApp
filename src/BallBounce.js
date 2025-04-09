import React, { useEffect, useRef, useState } from "react";
import { View, Dimensions, Animated, StyleSheet, Text, TouchableOpacity } from "react-native";

const { width, height } = Dimensions.get("window");

const BASKET_WIDTH = 100

const BallBounce = () => {
  const basketX = useRef(new Animated.Value(width / 2 - BASKET_WIDTH / 2));
  const ballSize = 50;
  const position = useRef(new Animated.ValueXY({ x: 100, y: 100 })).current;
  const velocity = useRef({ x: 4, y: 5 })
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);



  useEffect(() => {
    if(gameOver ) return;
    let animationFrame;

    const moveBall = () => {
      position.setValue({
        x: position.x._value + velocity.current.x,
        y: position.y._value + velocity.current.y,
      });
      // console.log("### y: ", position.y._value)
      // console.log("##### heifht", height)
      // let b = Math.round(height - 0 )
      // console.log("### b: ",  b)
      // if(position.y._value ==  700){
      //   velocity.current.y *= -1;

      // }
      const ballBottom = position.y._value + ballSize;
      const basketTop = height - 80; // Basket position from top
      const basketLeft = basketX.current._value;
      const basketRight = basketLeft + BASKET_WIDTH;

      // Log to help debug
      console.log("### Ball Y:", position.y._value);
      console.log("### Basket Position:", basketTop);
      console.log("### Ball Bottom:", ballBottom);

      // Check if the ball is near the basket
      if (
        ballBottom >= basketTop && // Ball is at the basket's level or below
        position.x._value >= basketLeft && // Ball is within basket's X position
        position.x._value <= basketRight // Ball is within basket's X position
      ) {
        console.log("### Ball hit the basket, reversing Y velocity");
        velocity.current.y *= -1; // Reverse Y velocity for bounce
        setScore(prev => prev + 1)
      }

      // Bounce on Left/Right Edges
      if (position.x._value <= 0 || position.x._value + ballSize >= width) {
        velocity.current.x *= -1;
      }

      // Bounce on Top/Bottom Edges
      if (position.y._value <= 0) {
        velocity.current.y *= -1;
      }

      if (ballBottom >= height) {
        setGameOver(true);
      }

      animationFrame = requestAnimationFrame(moveBall);
    };

    animationFrame = requestAnimationFrame(moveBall);

    return () => cancelAnimationFrame(animationFrame);
  }, [gameOver]); // Empty dependency array to run once

  const retryGame = () => {
    setScore(0);
    setGameOver(false);

    // Reset ball position and velocity
    position.setValue({ x: width / 2 - ballSize / 2, y: 100 });
    velocity.current = { x: 4, y: 5 };
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#eee" }}>
      {!gameOver ? <><Animated.View
        style={{
          width: ballSize,
          height: ballSize,
          borderRadius: ballSize / 2,
          backgroundColor: "red",
          position: "absolute",
          transform: [{ translateX: position.x }, { translateY: position.y }],
        }}
      />
        <Animated.View style={[styles.basket, { left: basketX.current }]} /></>
        : (
          <View style={styles.gameOverContainer}>
            <Text style={styles.gameOver}>Game Over! Final Score: {score}</Text>
            <TouchableOpacity onPress={retryGame} style={styles.retryButton}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}
    </View>
  );
};

export default BallBounce;

const styles = StyleSheet.create({
  basket: { position: "absolute", top: height - 80, width: 100, height: height / 30, backgroundColor: "yellow" },
  gameOverContainer: { alignItems: "center" },
  gameOver: { color: "white", fontSize: 24, textAlign: "center", marginBottom: 20 },
  retryButton: { backgroundColor: "green", padding: 15, borderRadius: 10 },
  retryText: { color: "white", fontSize: 20 },
})


// for multiple balls
// import React, { useEffect, useRef, useState } from "react";
// import { View, Dimensions, Animated } from "react-native";

// const { width, height } = Dimensions.get("window");

// const BallBounce = () => {
//   const ballSize = 50;
//   const balls = useRef([]).current; // Use ref to store balls without re-rendering
//   const [ballCount, setBallCount] = useState(1); // Track number of balls

//   useEffect(() => {
//     let animationFrame;

//     const moveBalls = () => {
//       balls.forEach((ball) => {
//         let newX = ball.position.x._value + ball.velocity.x;
//         let newY = ball.position.y._value + ball.velocity.y;

//         // Bounce on Left/Right Edges
//         if (newX <= 0 || newX + ballSize >= width) {
//           ball.velocity.x *= -1;
//         }

//         // Bounce on Top/Bottom Edges
//         if (newY <= 0 || newY + ballSize >= height) {
//           ball.velocity.y *= -1;
//         }

//         ball.position.setValue({ x: newX, y: newY });
//       });

//       animationFrame = requestAnimationFrame(moveBalls);
//     };

//     animationFrame = requestAnimationFrame(moveBalls);
//     return () => cancelAnimationFrame(animationFrame);
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (balls.length < 20) { // Limit to 20 balls for better performance
//         const newBall = {
//           id: balls.length + 1,
//           position: new Animated.ValueXY({ 
//             x: Math.random() * (width - ballSize), 
//             y: Math.random() * (height - ballSize) 
//           }),
//           velocity: { 
//             x: (Math.random() > 0.5 ? 1 : -1) * (3 + Math.random() * 3), 
//             y: (Math.random() > 0.5 ? 1 : -1) * (3 + Math.random() * 3) 
//           },
//         };

//         balls.push(newBall); // Directly modify ref array to avoid re-renders
//         setBallCount((prev) => prev + 1); // Trigger a lightweight update
//       }
//     }, 3000); // Add a new ball every 3 seconds

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <View style={{ flex: 1, backgroundColor: "#eee" }}>
//       {balls.map((ball) => (
//         <Animated.View
//           key={ball.id}
//           style={{
//             width: ballSize,
//             height: ballSize,
//             borderRadius: ballSize / 2,
//             backgroundColor: "red",
//             position: "absolute",
//             transform: [{ translateX: ball.position.x }, { translateY: ball.position.y }],
//           }}
//         />
//       ))}
//     </View>
//   );
// };

// export default BallBounce;

