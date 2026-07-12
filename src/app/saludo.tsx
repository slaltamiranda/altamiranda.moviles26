import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { globalStyles } from './styles';

export default function Saludo() {
  return (
    <View style={globalStyles.fondo}>
      <View style={globalStyles.contenedor}>

        <Text style={globalStyles.titulo}>Hola, desde otra pestaña</Text>
        <Link href="/" style={globalStyles.texto}>
          Volver al <span style={globalStyles.negrita}>Inicio</span>
        </Link>

      </View>
    </View>
  );
}
