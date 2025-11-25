// components/ui/Progress.tsx
import React from "react";
import { StyleSheet, View } from "react-native";

type ProgressProps = {
  value: number; // 0 to 100
  height?: number;
  backgroundColor?: string;
  fillColor?: string;
  borderRadius?: number;
};

export const Progress: React.FC<ProgressProps> = ({
  value,
  height = 8,
  backgroundColor = "#FAADC8",
  fillColor = "#EE2B8C",
  borderRadius = 999,
}) => {
  return (
    <View style={[styles.container, { height, backgroundColor, borderRadius }]}>
      <View
        style={[
          styles.fill,
          {
            width: `${Math.min(Math.max(value, 0), 100)}%`,
            backgroundColor: fillColor,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
});
