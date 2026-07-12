import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { globalStyles } from './styles';

export default function Perfil() {
  return (
    <View style={globalStyles.fondo}>
      <View style={globalStyles.contenedor}>

        <Text style={globalStyles.titulo}><span style={globalStyles.negrita}>Nombre:</span></Text>
        <Text style={globalStyles.texto}>Santiago Altamiranda</Text>

        <Text style={globalStyles.titulo}><span style={globalStyles.negrita}>Edad:</span></Text>
        <Text style={globalStyles.texto}>18</Text>

        <Text style={globalStyles.titulo}><span style={globalStyles.negrita}>Curso:</span></Text>
        <Text style={globalStyles.texto}>7mo 1ra Programacion</Text>

        {/* Link para volver a la pantalla de inicio */}
        <Link href="/" style={globalStyles.link}>
          Volver al <span style={globalStyles.negrita}>Inicio</span>
        </Link>

      </View>
    </View>
  );
}
