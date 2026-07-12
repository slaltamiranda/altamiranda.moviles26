import { Text, View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { globalStyles } from './styles';
import Card from '../components/Card';

export default function Index() {
  return (
    <View style={[globalStyles.fondo, globalStyles.centrar]}>
      <View style={[globalStyles.contenedor, globalStyles.centrar]}>

        <Text style={globalStyles.titulo}>Hola, esta es la pagina principal</Text>

          {/* Links */}
        
        <View style={{flexDirection: 'row'}}>
          <View style={globalStyles.cajaEnlace}>
            <Link href="/saludo" style={globalStyles.texto}>
              Ir a <span style={globalStyles.negrita}>Saludo</span>
            </Link>
          </View>
          
          <View style={globalStyles.cajaEnlace}>
            <Link href="/perfil" style={globalStyles.texto}>
              Ir a <span style={globalStyles.negrita}>Perfil</span>
            </Link>
          </View>

          <View style={globalStyles.cajaEnlace}>
            <Link href="/cajas" style={globalStyles.texto}>
              Ir a <span style={globalStyles.negrita}>Cajas</span>
            </Link>
          </View>
          <View style={globalStyles.cajaEnlace}>
            <Link href="/formulario" style={globalStyles.texto}>
              Ir a <span style={globalStyles.negrita}>Formulario</span>
            </Link>
          </View>
        </View>

          {/* Tarjetas */}
        <Card 
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXAW5cWryiYuiNQfLs8ceLFZwCkfpS3lq6ZLBnzSuXlfuns938L9OzJ2HR&s=10"
          titulo="Gato"
          descripcion="Esto es un gato."
        />
        <Card 
          imagen="https://static.bainet.es/clip/b1422701-8782-417b-ad33-8846b8641546_source-aspect-ratio_1600w_0.jpg"
          titulo="Ardilla"
          descripcion="Esto es una ardilla."
        />

      </View>
  </View>
      
  );
}