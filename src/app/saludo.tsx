import { Text, View, StyleSheet } from "react-native";
import { styles } from "./style";

export default function Index() {
  return (
    <View style={styles.bg}>

        <View style={styles.container}>

            <Text style={styles.text}>Hola desde otra pantalla</Text>
            
        </View>
    </View>
  );
}