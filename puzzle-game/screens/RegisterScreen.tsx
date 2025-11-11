// import React, { useState } from "react";
// import {
//   Alert,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { registerUser } from "../api/api";

// export default function RegisterScreen({ navigation }) {
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleRegister = async () => {
//     try {
//       const res = await registerUser(email, username, password);
//       Alert.alert("Success", "User registered successfully!");

//       // ✅ Navigate to Leaderboard Screen
//       navigation.replace("Leaderboard");

//     } catch (err) {
//       Alert.alert("Error", "Failed to register user");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Register</Text>

//       <TextInput
//         placeholder="Email"
//         style={styles.input}
//         value={email}
//         onChangeText={setEmail}
//       />

//       <TextInput
//         placeholder="Username"
//         style={styles.input}
//         value={username}
//         onChangeText={setUsername}
//       />

//       <TextInput
//         placeholder="Password"
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       <TouchableOpacity style={styles.btn} onPress={handleRegister}>
//         <Text style={styles.btnText}>Register</Text>
//       </TouchableOpacity>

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
//   title: {
//     fontSize: 28,
//     fontWeight: "700",
//     color: "#2C3E50",
//     marginBottom: 20,
//   },
//   input: {
//     width: "80%",
//     backgroundColor: "#FFF",
//     borderRadius: 10,
//     padding: 12,
//     marginVertical: 8,
//     fontSize: 16,
//     elevation: 2,
//   },
//   btn: {
//     backgroundColor: "#27AE60",
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 12,
//     marginTop: 16,
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "700",
//     fontSize: 18,
//   },
// });

import React from 'react'

const RegisterScreen = () => {
  return (
    <div>
      
    </div>
  )
}

export default RegisterScreen
