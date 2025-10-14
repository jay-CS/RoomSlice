import React from "react";
import { ScrollView, View } from "react-native";
import RoomateInfoCard from "./RoomateInfoCard";
import { useAppSelector } from "../../redux/hooks";

const RoomateList = () => {
  const roomates = useAppSelector((state) => state.userSliceReducer.roomates);
  return (
    <View
      style={{
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: "white", // White background like in design
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 16,
          padding: 16,
          paddingRight: roomates.length > 4 ? 16 : 16, // Ensure proper padding
        }}
        bounces={false}
        alwaysBounceHorizontal={false}
      >
        {roomates.map((roomate) => (
          <RoomateInfoCard key={roomate.name} roomate={roomate} />
        ))}
      </ScrollView>
    </View>
  );
};

export default RoomateList;
