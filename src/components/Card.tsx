import React from 'react';
import { View, Text, Image, StyleSheet, Button, Alert } from 'react-native';

interface Props {
  imagen: string;
  titulo: string;
  descripcion: string;
}

export default function Card({ imagen, titulo, descripcion }: Props) {
  return (
    <View style={styles.cajaTarjeta}>
      <Image 
        source={{ uri: imagen }} 
        style={styles.imagenTarjeta} 
      />

      <Text style={styles.textoTitulo}>{titulo}</Text>
      
      <Text style={styles.textoDescripcion}>{descripcion}</Text>

      <Button
        title="Boton"
        color="#AAAAAA" // Cambia el color del texto en iOS y el fondo en Android
        onPress={() => alert('Tocaste un botón')}
      />
    </View>
  );
}

// 
const styles = StyleSheet.create({
  cajaTarjeta: {
    backgroundColor: '#F4F7F6',
    padding: 15,
    borderRadius: 8,
    margin: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    minWidth: 300,
  },

  imagenTarjeta: {
    width: '100%',
    height: 150,
    backgroundColor: '#FFFFFF',
  },

  textoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black', 
    marginBottom: 5,
  },

  textoDescripcion: {
    fontSize: 14,
    color: 'grey',
  },
});