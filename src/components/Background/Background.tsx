import React from "react";
import { View, StyleSheet, ImageBackground, SafeAreaView } from "react-native";

type BackgroundProps = {
  children: React.ReactNode;
};

const Background: React.FC<BackgroundProps> = ({ children }) => {
  return (
    <View style={styles.container}>
      <View style={styles.darkBackground}>

      <ImageBackground
        source={require("../../../assets/images/grain.jpg")}
        style={styles.backgroundImage}
        resizeMode="repeat"
      />
      </View>
      
      <SafeAreaView style={styles.content}>{children}</SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  darkBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0B0B0F",
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
    opacity: 0.1, 
  },
  content: {
    flex: 1,
    alignItems: 'center'
  }
});

export default Background;
