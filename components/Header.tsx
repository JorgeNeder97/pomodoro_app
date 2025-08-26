import { Audio } from "expo-av";
import React, { Dispatch, SetStateAction } from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
    setTime: Dispatch<SetStateAction<number>>,
    currentTime: "POMO" | "SHORT" | "BREAK",
    setCurrentTime: Dispatch<SetStateAction<"POMO" | "SHORT" | "BREAK">>;
    setIsActive: Dispatch<SetStateAction<boolean>>;
}

const options = ["Pomodoro", "Short Break", "Long Break"];
const currentOptions = ["POMO", "SHORT", "BREAK"] as const;

const Header = ({ setTime, currentTime, setCurrentTime, setIsActive }: HeaderProps) => {

    async function playSound() {
        const { sound } = await Audio.Sound.createAsync(require("../assets/switch.mp3"),)
        await sound.playAsync();
    };

    function handlePress(index: number) {
        const newTime = index === 0 ? 25 : index === 1 ? 5 : 15;
        setCurrentTime(currentOptions[index]);
        setTime(newTime * 60);
        setIsActive(false);
        playSound();
    }    

    return (
        <View className="flex-row gap-2">
            {options.map((item, index) => (
                <TouchableOpacity key={index} onPress={() => handlePress(index)}>
                    <Text className={`text-xl font-medium text-text-light bg-primary-normal px-4 py-4 rounded`}>{item}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

export default Header;
