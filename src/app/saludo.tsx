import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { globalStyles } from './styles';

export default function Saludo() {
  return (
    <View style={[globalStyles.fondo, globalStyles.centrar]}>
      <View style={[globalStyles.contenedor, globalStyles.centrar]}>

        <Text style={globalStyles.titulo}>Hola, desde otra pestaña</Text>
        <View style={globalStyles.cajaEnlace}>
          <Link href="/" style={globalStyles.texto}>
            Volver a <span style={globalStyles.negrita}>Inicio</span>
          </Link>
        </View>

      </View>
    </View>
  );
}
