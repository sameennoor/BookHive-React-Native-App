import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { RFPercentage } from "react-native-responsive-fontsize";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#A0E9E0", "#FDEBC9"]}
      style={styles.container}
    >
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeSigZ2P2yHyxCGPe-vE9BIpvHkNMR6vFBfA&s",
        }}
        style={styles.logo}
      />

      <Text style={styles.title}>📚 BookHive</Text>
      <Text style={styles.subtitle}>Manage Library Smartly</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#008080" }]}
          onPress={() => navigation.navigate("SignIn")}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#FF7F50" }]}
          onPress={() => navigation.navigate("SignUp")}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: width * 0.08,
  },

  logo: {
    width: width * 0.35,
    height: width * 0.35,
    borderRadius: (width * 0.35) / 2,
    marginBottom: 30,
    borderWidth: 3,
    borderColor: "#FF7F50",
  },

  title: {
    fontSize: RFPercentage(5),
    fontWeight: "700",
    color: "#008080",
    marginBottom: 10,
    textAlign: "center",
    textShadowColor: "#00000020",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  subtitle: {
    fontSize: RFPercentage(2.4),
    color: "#444",
    marginBottom: 50,
    textAlign: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  button: {
    flex: 1,
    paddingVertical: height * 0.025,
    marginHorizontal: 10,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: RFPercentage(2.5),
    fontWeight: "600",
  },
});
