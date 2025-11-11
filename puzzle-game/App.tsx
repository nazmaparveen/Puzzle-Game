import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import GameScreen from "./screens/GameScreen";
import LeaderboardScreen from "./screens/LeaderboardScreen";
import RegisterScreen from "./screens/RegisterScreen";
// import GameScreen from "./screens/GameScreen";
// import LeaderboardScreen from "./screens/LeaderboardScreen";
// import RegisterScreen from "./screens/RegisterScreen";

export type RootStackParamList = {
register: undefined;
  game: undefined;
  leaderboard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
  <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }}>



        <Stack.Screen name="register" component={RegisterScreen} />
        <Stack.Screen name="game" component={GameScreen} />
        <Stack.Screen name="leaderboard" component={LeaderboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}



