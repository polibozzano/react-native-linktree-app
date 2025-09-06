import React from "react";
import { View, Text } from "react-native";
import { styles } from "./SkillsRowStyles";
import StarRating from "../Star Rating/StarRating";

interface SkillRowProps {
    name: string;
    level: number;
}

const SkillRow: React.FC<SkillRowProps> = ({name, level}) => {
    return (
        <View style={styles.row}>
            <Text style={styles.name}>{name}</Text>
            <StarRating rating={level}/>
        </View>
    )
}
export default SkillRow;