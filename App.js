import React from "react";
import Principal from "./src/Telas/Principal";
import Hobbies from "./src/Telas/Hobbies";
import Filmes from "./src/Telas/Filmes";
import Viagens from "./src/Telas/Viagens";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

function App() {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">
        <Stack.Screen
          name="Principal"
          component={Principal}
          options={{ title: "Bem-Vindo(a)", headerStyle: { backgroundColor: "black" }, headerTintColor: "white" }}
        />
        <Stack.Screen
          name="Hobbies"
          component={Hobbies}
          options={{ title: "Hobbies", headerStyle: { backgroundColor: "red" }, headerTintColor: "black" }}
        />
        <Stack.Screen
          name="Filmes"
          component={Filmes}
          options={{ title: "Filmes", headerStyle: { backgroundColor: "blue" }, headerTintColor: "white" }}
        />
        <Stack.Screen
          name="Viagens"
          component={Viagens}
          options={{ title: "Viagens", headerStyle: { backgroundColor: "yellow" }, headerTintColor: "black" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
