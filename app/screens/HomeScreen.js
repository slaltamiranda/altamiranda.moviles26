import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { globalStyles } from './globalStyles.js';

export default function HomeScreen({ navigation }) {

    const infoPeli = {
        titulo: "Interstellar",
        anio: 2014,
        genero: "Ciencia ficción"
    };

    return (
        <View style={globalStyles.fondo}>
            <Text style={globalStyles.titulo}>Bienvenido a PapuCine</Text>
            
            {/* Botones para ir a Peliculas y Contacto */}
            <TouchableOpacity style={globalStyles.boton} title="Ir a Película" onPress={() => navigation.navigate('Pelicula', { pelicula: infoPeli })}>
                <Text style={globalStyles.botonTexto}>IR A PELICULAS</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={globalStyles.boton} title="Ir a Contacto" onPress={() => navigation.navigate('Contacto')}>
                <Text style={globalStyles.botonTexto}>IR A CONTACTO</Text>
            </TouchableOpacity>
        </View>
    );
}