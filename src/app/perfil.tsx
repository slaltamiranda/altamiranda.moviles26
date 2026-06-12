import { Text, View, StyleSheet } from "react-native";
import { styles } from "./style";

export default function Index() {
  return (
    <View style={styles.bg}>

        <View style={styles.container}>
            <Text style={styles.title}>Nombre: Altamiranda Santiago</Text>
            <Text style={styles.title}>Edad: 18 años</Text>
            <Text style={styles.title}>Curso: 7mo 1ra Programacion</Text>
        </View>

    </View>
  );
}