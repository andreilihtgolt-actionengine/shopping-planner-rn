import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  Button,
  Platform,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { login } from "../api/auth.api";
import { useNavigation } from "@react-navigation/native";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<any>();

  const handleLogin = async () => {
    try {
      const response = await login(email, password);

      console.log("LOGIN SUCCESS:", response);

      navigation.replace("Home");
    } catch (error: any) {
      Alert.alert("Login failed", error?.response?.data?.message || "Error");
    } finally {
    }
  };

  return (
    <View style={style.container}>
      <Text style={style.text}>Welcome to Shopping planner</Text>
      <Image
        source={{
          uri: "https://uxwing.com/wp-content/themes/uxwing/download/e-commerce-currency-shopping/shopping-bag-white-icon.png",
        }}
        style={style.image}
      />
      <TextInput
        style={style.input}
        placeholder="Enter your Login"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={style.input}
        placeholder="Enter your Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />
      <Button title="Login" onPress={handleLogin} color="#ffffff" />
    </View>
  );
};

export default Login;

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#191A1F",
  },
  text: {
    color: "white",
    fontSize: 24,
    textAlign: "center",
    fontWeight: "bold",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 20,
    color: "white",
    width: "80%",
  },
  image: {
    width: 100,
    height: 100,
    marginTop: 20,
  },
});
