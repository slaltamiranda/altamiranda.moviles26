import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { globalStyles } from './styles';

export default function Saludo() {
  return (
    <View style={globalStyles.fondo}>
      <View style={globalStyles.contenedor}>

        <Text style={globalStyles.titulo}>Hola, desde otra pestaña</Text>
        <View style={globalStyles.cajaEnlace}>
          <Link href="/saludo" style={globalStyles.texto}>
            Ir a <span style={globalStyles.negrita}>Saludo</span>
          </Link>
        </View>

      </View>
    </View>
  );
}
