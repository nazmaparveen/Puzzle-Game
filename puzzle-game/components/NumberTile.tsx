import React from "react";
import { View, Text, StyleSheet } from "react-native";

const colors = ["#F7DC6F", "#F1948A", "#82E0AA", "#85C1E9"];

interface Props {
  value: number;
  index: number;
}

export default function NumberTile({ value, index }: Props) {
  const color = colors[index % colors.length];
  return (
    <View style={[styles.tile, { backgroundColor: color }]}>
      <Text style={styles.text}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 70,
    height: 70,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
  },
  text: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2C3E50",
  },
});
