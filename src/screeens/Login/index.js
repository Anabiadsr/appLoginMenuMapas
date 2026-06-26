import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function Login({ navigation }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  async function entrar() {
    if (usuario === "" || senha === "") {
      Alert.alert("Atenção", "Preencha usuário e senha.");
      return;
    }

    const form = new FormData();
    form.append("usuario", usuario);
    form.append("senha", senha);

    try {
      // MUDE PELO IP DO SEU COMPUTADOR
      const resposta = await fetch(
        "http://10.67.57.182/appLoginMenuMapas/login.php",
        {
          method: "POST",
          body: form,
        }
      );

      const dados = await resposta.json();

      if (dados.status === "sucesso") {

  if (dados.tipo_usuario === "USUARIOCOMUM") {

    navigation.replace("Home_Usu_Comum");

  } else if (dados.tipo_usuario === "USUARIORESTRITO") {

    navigation.replace("Home_Uso_Restrito");

  }

} else {

  Alert.alert("Erro", "Usuário ou senha inválidos.");

}
    } catch (erro) {
      Alert.alert(
        "Erro",
        "Não foi possível conectar ao servidor.\nVerifique o Laragon e o IP."
      );
      console.log(erro);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>APP GEOMAPAS</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={usuario}
        onChangeText={setUsuario}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.botao} onPress={entrar}>
        <Text style={styles.textoBotao}>ENTRAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F5F5F5",
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
    color: "#0B5394",
  },

  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    backgroundColor: "#FFF",
  },

  botao: {
    backgroundColor: "#0B5394",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
  },
});