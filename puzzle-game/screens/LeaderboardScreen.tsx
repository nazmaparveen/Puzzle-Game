// import React, { useEffect, useState } from "react";
// import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { getTopScores } from "../api/api";

// export default function LeaderboardScreen({ navigation }) {
//   const [scores, setScores] = useState([]);

//   useEffect(() => {
//     (async () => {
//       const data = await getTopScores();
//       setScores(data);
//     })();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>🏆 Leaderboard</Text>

//       <FlatList
//         data={scores}
//         keyExtractor={(item, index) => index.toString()}
//         renderItem={({ item, index }) => (
//           <View style={styles.scoreRow}>
//             <Text style={styles.rank}>{index + 1}.</Text>
//             <Text style={styles.name}>{item.user?.username || "Player"}</Text>
//             <Text style={styles.score}>{item.value}</Text>
//           </View>
//         )}
//       />

//       <TouchableOpacity
//         style={styles.btn}
//         onPress={() => navigation.navigate("Game")}
//       >
//         <Text style={styles.btnText}>Play Again</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FEF9E7",
//     padding: 20,
//     alignItems: "center",
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "700",
//     marginVertical: 20,
//     color: "#2C3E50",
//   },
//   scoreRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     backgroundColor: "#FDEBD0",
//     padding: 12,
//     borderRadius: 10,
//     marginVertical: 6,
//     width: "90%",
//   },
//   rank: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#E67E22",
//   },
//   name: {
//     fontSize: 18,
//     color: "#2C3E50",
//   },
//   score: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#27AE60",
//   },
//   btn: {
//     backgroundColor: "#3498DB",
//     paddingVertical: 10,
//     paddingHorizontal: 24,
//     borderRadius: 12,
//     marginTop: 20,
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "700",
//     fontSize: 18,
//   },
// });

import React from 'react'

const LeaderboardScreen = () => {
  return (
    <div>
      
    </div>
  )
}

export default LeaderboardScreen

