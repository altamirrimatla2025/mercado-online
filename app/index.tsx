import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const router = useRouter();
  const [fundoEscuro, setFundoEscuro] = useState(true);
  const handlePress = () => {
    router.push("/produtos");
    setFundoEscuro( !fundoEscuro);
    Alert.alert("sucesso!" , "voce clicou no botao do dev Altamir");
  };
  return (
  <View style={styles.container}>

    <Image 
      source={require("../assets/images/perfil.png")} 
      style={styles.perfil}
    />

    <Text style={styles.texto}>SUPERMERCADO VIRTUAL</Text>

    <TouchableOpacity style={styles.botao} onPress={handlePress}>
      <Text style={styles.textoBotao}>ENTER</Text>
    </TouchableOpacity>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: 'center', 
    alignItems: 'center',    
  },
  texto: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#00FF00",
    marginTop: 20,
    marginBottom: 20,
    textAlign: "center"
  },
  botao: {
    backgroundColor: "#00FF00",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#121212",
    fontSize: 18,
    fontWeight: "bold" ,
  },
  perfil: {
    width: 300,
    height: 250,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#121212",
    marginBottom: 20,
  }
});