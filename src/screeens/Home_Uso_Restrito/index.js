import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function Home_Uso_Restrito({ navigation }) {

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Usuário Restrito
      </Text>

      <Text style={styles.subtitulo}>
        Escolha uma opção
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("MapaCliquePontos")}
      >

        <Text style={styles.textoBotao}>
          📍 Mapa Clique Pontos
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("MapaPoligono")}
      >

        <Text style={styles.textoBotao}>
          🟢 Mapa Polígono
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container:{

    flex:1,

    justifyContent:"center",

    alignItems:"center",

    backgroundColor:"#F5F5F5",

    padding:20

  },

  titulo:{

    fontSize:30,

    fontWeight:"bold",

    color:"#E67E22",

    marginBottom:10

  },

  subtitulo:{

    fontSize:18,

    marginBottom:40,

    color:"#555"

  },

  botao:{

    width:"90%",

    backgroundColor:"#E67E22",

    padding:18,

    borderRadius:12,

    marginBottom:20,

    alignItems:"center",

    elevation:5

  },

  textoBotao:{

    color:"#FFF",

    fontSize:18,

    fontWeight:"bold"

  }

});