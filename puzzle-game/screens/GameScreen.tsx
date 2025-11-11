// import React, { useEffect, useState } from "react";
// import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import GameBoard from "../components/GameBoard";

// export default function GameScreen() {
//   const [grid, setGrid] = useState<number[][]>([
//     [8, 5, 1, 2],
//     [6, 4, 9, 9],
//     [7, 2, 1, 3],
//     [2, 6, 7, 0],
//   ]);
//   const [score, setScore] = useState(420);
//   const [time, setTime] = useState(97); // seconds

//   useEffect(() => {
//     const timer = setInterval(() => setTime((t) => (t > 0 ? t - 1 : 0)), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const addRow = () => {
//     const newRow = Array(4)
//       .fill(0)
//       .map(() => Math.floor(Math.random() * 9) + 1);
//     setGrid((prev) => [...prev.slice(1), newRow]);
//     setScore((prev) => prev + 50);
//   };

//   return (
//     <View style={styles.container}>
//       <GameBoard grid={grid} />
//       <TouchableOpacity style={styles.addBtn} onPress={addRow}>
//         <Text style={styles.btnText}>+ Add Row</Text>
//       </TouchableOpacity>
//       <View style={styles.footer}>
//         <Text style={styles.footerText}>
//           {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, "0")}
//         </Text>
//         <Text style={styles.footerText}>Score: {score}</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FEF9E7",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   addBtn: {
//     backgroundColor: "#3498DB",
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 12,
//     marginTop: 20,
//   },
//   btnText: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "700",
//   },
//   footer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     width: "60%",
//     marginTop: 20,
//   },
//   footerText: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#2C3E50",
//   },
// });


import React from 'react'

const GameScreen = () => {
  return (
    <div>
      
    </div>
  )
}

export default GameScreen

