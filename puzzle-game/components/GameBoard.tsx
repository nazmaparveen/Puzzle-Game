import React from "react";
import { View, StyleSheet } from "react-native";
import NumberTile from "./NumberTile";

interface Props {
  grid: number[][];
}

export default function GameBoard({ grid }: Props) {
  return (
    <View style={styles.board}>
      {grid.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((value, colIndex) => (
            <NumberTile key={colIndex} value={value} index={rowIndex + colIndex} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: "#FAF3DD",
    padding: 12,
    borderRadius: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
  },
});
