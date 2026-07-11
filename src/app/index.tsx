import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { styles } from './styles';
import Card from '../components/Card';

export default function Index() {
  return (
    <View style={styles.fondo}>
      <View style={styles.contenedor}>

        <Text style={styles.titulo}>Hola, esta es la pagina principal</Text>

          {/* Links */}
        <Link href="/saludo" style={styles.texto}> 
          Ir a <span style={styles.negrita}>Saludo</span>
        </Link>
        <Link href="/" style={styles.texto}>
          Ir a <span style={styles.negrita}>Perfil</span>
        </Link>
        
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