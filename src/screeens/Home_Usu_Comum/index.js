import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function Home_Usu_Comum({ navigation }) {

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Usuário Comum
      </Text>

      <Text style={styles.subtitulo}>
        Escolha uma opção
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("MapaPontoFixo")}
      >
        <Text style={styles.textoBotao}>
          📍 Mapa Ponto Fixo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("MapaDestinoRota")}
      >
        <Text style={styles.textoBotao}>
          🛣️ Mapa Destino / Rota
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

    backgroundColor:"#F2F2F2",

    padding:20

  },

  titulo:{

    fontSize:30,

    fontWeight:"bold",

    color:"#0B5394",

    marginBottom:10

  },

  subtitulo:{

    fontSize:18,

    marginBottom:40,

    color:"#555"

  },

  botao:{

    width:"90%",

    backgroundColor:"#0B5394",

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