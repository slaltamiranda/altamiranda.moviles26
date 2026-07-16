import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { globalStyles } from './globalStyles.js';

export default function PeliculaScreen({ route, navigation }) {

    const { pelicula } = route.params || {};

    return (
        <View style={globalStyles.fondo}>
            <View style={globalStyles.contenedor}>
                {pelicula ? (
                    <View style={globalStyles.infoContainer}>
                    <Text style={globalStyles.texto}><Text style={globalStyles.bold}>Título:</Text> {pelicula.titulo}</Text>
                    <Text style={globalStyles.texto}><Text style={globalStyles.bold}>Año:</Text> {pelicula.anio}</Text>
                    <Text style={globalStyles.texto}><Text style={globalStyles.bold}>Género:</Text> {pelicula.genero}</Text>
                    </View>
                ) : (
                    <Text style={globalStyles.texto}>No se encontraron datos de la película.</Text>
                )}
            </View>

            <TouchableOpacity style={globalStyles.boton} onPress={() => navigation.goBack()}>
                <Text style={globalStyles.botonTexto}>VOLVER AL INICIO</Text>
            </TouchableOpacity>
        </View>
    );
}