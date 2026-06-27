import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { styles } from './styles';

export default function Saludo() {
  return (
    <View style={styles.fondo}>
      <View style={styles.container}>

        <Text style={styles.title}>¡Hola! Bienvenido a la pantalla de saludo.</Text>
        <Link href="/" style={styles.text}>
          Volver al <span style={styles.negrita}>Inicio</span>
        </Link>

      </View>
    </View>
  );
}
