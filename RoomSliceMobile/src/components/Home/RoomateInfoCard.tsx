import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Roomate } from "../../../types/types";
import Avatar from "../common/Avatar";

const RoomateInfoCard = ({ roomate }: { roomate: Roomate }) => {
  return (
    <View style={styles.container}>
      <Avatar
        name={roomate.name}
        imageUrl={roomate.image}
        size="large"
        showOnlineStatus={true}
        isOnline={roomate.online}
      />

      {/* Name */}
      <Text style={styles.name}>{roomate.name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    minWidth: 60,
  },
  name: {
    fontSize: 12,
    fontWeight: "500",
    color: "#374151",
    textAlign: "center",
  },
});

export default RoomateInfoCard;
