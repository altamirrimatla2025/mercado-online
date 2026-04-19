import { StyleSheet, Text, View } from "react-native";

export default function produtos() {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>lista de produtos</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, justifyContent: "center" , alignItems:  "center" , backgroundColor: "#121212" },
    texto: { color: "#00FF00" , fontSize: 24 }
});