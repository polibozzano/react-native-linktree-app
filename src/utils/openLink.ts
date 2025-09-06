import { Alert, Linking } from "react-native";

export async function openLink(url: string) {
    try {
        const canOpen = await Linking.canOpenURL(url);
        if(!canOpen) {
            Alert.alert('Link inválido', 'Não foi possível abrir este link.');
            return;
        }
        await Linking.openURL(url);
    } catch (error) {
        Alert.alert('Error', 'Ocorreu um erro ao tentar abrir o link');
    }
}