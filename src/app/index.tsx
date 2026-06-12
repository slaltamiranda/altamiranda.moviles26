import { Text, View, StyleSheet } from "react-native";
import { styles } from "./style";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.bg}>

      <View style={styles.container}>

        <Text style={styles.title}>Bienvenido a mi app</Text>
        <Link href="/saludo" style={styles.text}>
          Ir a Saludo
        </Link>
        <Link href="/perfil" style={styles.text}>
          Ir a Perfil
        </Link>

      </View>

    </View>
  );
}