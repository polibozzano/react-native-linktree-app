import React from "react";
import { Image, View } from "react-native";
import { styles } from "./AvatarStyles";

interface AvatarProps {
    size?: number;
}

const Avatar: React.FC<AvatarProps> = ({size = 120}) => {
    return (
        <View style={[styles.container, {width:size, height: size, borderRadius: size /2}]}>
            <Image
             source={require('../../../assets/images/profile.png')}
             style={{ width: size, height: size, borderRadius: size / 2 }}
             resizeMode="cover"
            />
        </View>
    );
};

export default Avatar;