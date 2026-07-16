import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { globalStyles } from './globalStyles.js';

export default function ContactoScreen({ navigation }) {
    return (
        <View style={globalStyles.fondo}>
            <Text style={globalStyles.titulo}>Información de Contacto</Text>
            <View style={globalStyles.contenedor}>
                <Text style={globalStyles.texto}>Soporte: info@papucine.com</Text>
                <Text style={globalStyles.texto}>Teléfono: +54 11 1234-5678</Text>
            </View>
            
            <TouchableOpacity style={globalStyles.boton} onPress={() => navigation.goBack()}>
                <Text style={globalStyles.botonTexto}>VOLVER AL INICIO</Text>
            </TouchableOpacity>
        </View>
    );
}