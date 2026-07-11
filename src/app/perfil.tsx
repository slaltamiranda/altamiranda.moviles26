import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { styles } from './styles';

export default function Perfil() {
  return (
    <View style={styles.fondo}>
      <View style={styles.contenedor}>

        <Text style={styles.titulo}><span style={styles.negrita}>Nombre:</span></Text>
        <Text style={styles.texto}>Santiago Altamiranda</Text>

        <Text style={styles.titulo}><span style={styles.negrita}>Edad:</span></Text>
        <Text style={styles.texto}>18</Text>

        <Text style={styles.titulo}><span style={styles.negrita}>Curso:</span></Text>
        <Text style={styles.texto}>7mo 1ra Programacion</Text>

        {/* Link para volver a la pantalla de inicio */}
        <Link href="/" style={styles.link}>
          Volver al <span style={styles.negrita}>Inicio</span>
        </Link>

      </View>
    </View>
  );
}
