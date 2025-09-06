import React, { useState } from "react";
import { Text, Pressable, ActivityIndicator, View } from "react-native";
import { styles } from "./ButtonStyles";

interface LinkButtonProps {
    label: string;
    onPress: () => void | Promise<void>;
    loading?: boolean;
}

const LinkButton: React.FC<LinkButtonProps> = ({label, onPress, loading}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable style={({pressed}) => [
            styles.button,
            pressed && styles.pressed,
            isHovered && styles.hover
            ]} 
            onPress={onPress}
            onHoverIn={() => setIsHovered(true)}
            onHoverOut={() => setIsHovered(false)}>
            <View style={styles.contentRow}>
                <Text style={styles.label}>{label}</Text>
                {loading ? <ActivityIndicator/> : null}
            </View>
        </Pressable>
    )
};

export default LinkButton;