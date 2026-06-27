import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { styles } from './styles';

export default function HomeScreen() {
  return (
    <View style={styles.fondo}>
      <View style={styles.container}>

        <Text style={styles.title}>Hola, esta es la pagina principal</Text>

          {/* Links para navegar a otras pantallas */}
        <Link href="/saludo" style={styles.text}>
          Ir a <span style={styles.negrita}>Saludo</span>
        </Link>
        <Link href="/perfil" style={styles.text}>
          Ir a <span style={styles.negrita}>Perfil</span>
        </Link>

      </View>
  </View>
      
  );
}