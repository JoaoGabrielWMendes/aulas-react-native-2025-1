import { View, Text } from "react-native";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import PaginaInicial from "../screens/PaginaInicial";

const AppStack = createStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <AppStack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerTitleAlign: "center",
          headerTintColor: "red",
        }}
      >
        <AppStack.Screen
          name="Login"
          component={Login}
          options={{
            headerShown: false,
          }}
        />
        <AppStack.Screen name="Cadastro" component={Cadastro} />
        <AppStack.Screen name="PaginaInicial" component={PaginaInicial} />
      </AppStack.Navigator>
    </NavigationContainer>
  );
}
