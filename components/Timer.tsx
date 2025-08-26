import React from "react";
import { Text, View } from "react-native";

const Timer = ({ time }: { time: number }) => {
    
    const formattedTime = `${Math.floor(time / 60).toString().padStart(2, "0")}:${(time % 60).toString().padStart(2, "0")}`;
    
    return (
        <View className="w-full">
            <Text className="bg-white mx-4 rounded-xl py-20 font-bold text-8xl text-center">{formattedTime}</Text>
        </View>
    );
};

export default Timer;
