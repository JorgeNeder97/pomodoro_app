import Header from "@/components/Header";
import Timer from "@/components/Timer";
import { Audio } from "expo-av";
import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const click = require("../assets/click.mp3");
const alarm = require("../assets/alarm.mp3");

// Configuración global de notificaciones
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: false,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export default function Index() {
    const [time, setTime] = useState<number>(25 * 60);
    const [currentTime, setCurrentTime] = useState<"POMO" | "SHORT" | "BREAK">("POMO");
    const [isActive, setIsActive] = useState<boolean>(false);

    // Solicitar permisos de notificación al iniciar la app
    useEffect(() => {
        const requestPermissions = async () => {
            const { status: existingStatus } = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;

            if (existingStatus !== "granted") {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }

            if (finalStatus !== "granted") {
                alert("Debes habilitar las notificaciones para aprovechar Pomodoro App al máximo");
            }
        };

        requestPermissions();
    }, []);

    function handleStartStop() {
        playSound(click);

        if (!isActive) {
            // Programar notificación local cuando termine el ciclo
            Notifications.scheduleNotificationAsync({
                content: {
                    title: currentTime == "POMO"
                        ? "⏰ Pomodoro en progreso"
                        : "⏰ Descanso en progreso",
                    body: currentTime == "POMO"
                        ? "Manos a la obra! 💻"
                        : "Tiempo de descansar! 🕒",
                    sound: true,
                },
                trigger: { seconds: time } as Notifications.NotificationTriggerInput,
            });
        } else {
            // Si detiene el timer, cancela todas las notificaciones programadas
            Notifications.cancelAllScheduledNotificationsAsync();
        }

        setIsActive(!isActive);
    }

    async function playSound(source: any) {
        const { sound } = await Audio.Sound.createAsync(source);
        await sound.playAsync();
    }

    useEffect(() => {
        let intervalId: NodeJS.Timeout | null = null;

        if (isActive) {
            intervalId = setInterval(() => {
                setTime((prevTime) => {
                    if (prevTime <= 1) {
                        Notifications.scheduleNotificationAsync({
                            content: {
                                title: currentTime == "POMO"
                                    ? "✅ Pomodoro terminado!"
                                    : "✅ Terminó el descanso!",
                                body: currentTime == "POMO"
                                    ? "Toma un descanso 😌"
                                    : "Hora de trabajar 💪",
                                sound: true,
                            },
                            trigger: null,
                        });

                        playSound(alarm);

                        setIsActive(false);
                        if(currentTime == "POMO") {
                            setCurrentTime("SHORT");
                            return 300;
                        } else {
                            setCurrentTime("POMO");
                            return 1500;
                        }
                    }
                    return prevTime - 1;
                });
            }, 1000);
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [isActive]);

    return (
        <View className="flex-1 gap-20 justify-start items-center bg-primary-light">
            <Text className="text-center text-4xl mt-20 font-bold text-primary-normal">
                🍅 Pomodoro App 🍅
            </Text>

            <Header
                setTime={setTime}
                currentTime={currentTime}
                setCurrentTime={setCurrentTime}
                setIsActive={setIsActive}
            />

            <Timer time={time} />

            <TouchableOpacity
                className="w-full mt-10"
                onPress={handleStartStop}
            >
                <Text
                    className={`mx-4 rounded-lg text-center font-bold text-xl py-4 text-white ${
                        isActive ? "bg-primary-dark" : "bg-primary-normal"
                    }`}
                    key={isActive ? "stop" : "start"}
                >
                    {isActive ? "STOP" : "START"}
                </Text>
            </TouchableOpacity>

            <Text className="absolute bottom-3 right-5 text-red-900 font-normal">
                🚀 Powered By{" "}
                <Text className="text-red-900 font-bold">JorgeNeder97</Text>
            </Text>
        </View>
    );
}
