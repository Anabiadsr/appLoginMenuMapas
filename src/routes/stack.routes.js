import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from '../screeens/Login';

import Home_Usu_Comum from '../screeens/Home_Usu_Comum';
import Home_Uso_Restrito from '../screeens/Home_Uso_Restrito';

import MapaPontoFixo from '../screeens/MapaPontoFixo';
import MapaDestinoRota from '../screeens/MapaDestinoRota';
import MapaCliquePontos from '../screeens/MapaCliquePontos';
import MapaPoligono from '../screeens/MapaPoligono';

const Stack = createStackNavigator();

export default function StackRoutes() {

  return (

    <NavigationContainer>

      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false
        }}
      >

        <Stack.Screen
          name="Login"
          component={Login}
        />

        <Stack.Screen
          name="Home_Usu_Comum"
          component={Home_Usu_Comum}
        />

        <Stack.Screen
          name="Home_Uso_Restrito"
          component={Home_Uso_Restrito}
        />

        <Stack.Screen
          name="MapaPontoFixo"
          component={MapaPontoFixo}
        />

        <Stack.Screen
          name="MapaDestinoRota"
          component={MapaDestinoRota}
        />

        <Stack.Screen
          name="MapaCliquePontos"
          component={MapaCliquePontos}
        />

        <Stack.Screen
          name="MapaPoligono"
          component={MapaPoligono}
        />

      </Stack.Navigator>

    </NavigationContainer>

  );

}