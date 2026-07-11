import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { styles } from './styles';

export default function Saludo() {
  return (
    <View style={styles.fondo}>
      <View style={styles.contenedor}>

        <Text style={styles.titulo}>Hola, desde otra pestaña</Text>
        <Link href="/" style={styles.texto}>
          Volver al <span style={styles.negrita}>Inicio</span>
        </Link>

      </View>
    </View>
  );
}
