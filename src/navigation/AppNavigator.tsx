import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import HomeScreen from "../screens/HomeScreen";
import SkillsScreen from "../screens/SkillsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen 
                name="Poli" 
                component={HomeScreen}
                options={{ headerShown: false}}/>
            <Stack.Screen 
                name="Skills" 
                component={SkillsScreen}
                options={{
                    headerTransparent: true,
                    headerShown: true,
                    headerTitle: '',
                    headerTintColor: "#FFF",
                }}/>
        </Stack.Navigator>
    );
};

export default AppNavigator;