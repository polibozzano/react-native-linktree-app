import React, { useState } from 'react';
import { View, Text, StatusBar } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { LINKS } from '../constants/links';
import { openLink } from '../utils/openLink';
import Avatar from '../components/Avatar/Avatar';
import LinkButton from '../components/LinkButton/LinkButton';
import { styles } from './styles/HomeStyles';
import Background from '../components/Background/Background';

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Poli'>;

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
    const [loading, setLoading] = useState<string | null>(null);

    const handleOpen = async(which: string, url: string) => {
        try {
            setLoading(which);
            await openLink(url);
        } finally {
            setLoading(null);
        }
    };

    return (
    <Background>
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            
            <View style={styles.header}>
                <Avatar size={160}/>
                <Text style={styles.title}>Poliana Bozzano</Text>
                <Text style={styles.subtitle}>Front-End Developer </Text>
                <Text style={styles.text}>JavaScript • TypeScript • React • RN • Node.js</Text>
            </View>

            <LinkButton
                label='★ Github'
                onPress={() => handleOpen('github', LINKS.github)}
                loading={loading === 'github'}
            />

            <LinkButton
                label='★ LinkedIn'
                onPress={() => handleOpen('linkedin', LINKS.linkedin)}
                loading={loading === 'linkedin'}
            />

            <LinkButton
                label='★ Portfolio'
                onPress={() => handleOpen('portfolio', LINKS.portfolio)}
                loading={loading === 'portfolio'}
            />

            <LinkButton
                label='★ Skills'
                onPress={() => navigation.navigate('Skills')}
            />

        </View>   
    </Background>
    )
}

export default HomeScreen;