import React from 'react';
import {View, Text, ScrollView, StatusBar} from 'react-native';
import { SKILLS } from '../constants/skills';
import Avatar from '../components/Avatar/Avatar';
import SkillRow from '../components/Skills/SkillsRow';
import { styles } from './styles/SkillsStyles';
import Background from '../components/Background/Background';

const SkillsScreen: React.FC = () => {
    return (
    <Background>
        <View style={styles.container}>
            <StatusBar barStyle='light-content'/>

            <Avatar size={160}/>
            <Text style={styles.title}>Skills</Text>

            <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
                {SKILLS.map((skill) => (
                    <SkillRow key={skill.name} name={skill.name} level={skill.level}/>
                ))}
            </ScrollView>

        </View>
    </Background>
    )
}

export default SkillsScreen;