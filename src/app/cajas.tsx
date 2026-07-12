import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { globalStyles } from './styles';
export default function Cajas() {
    
  const [color, setColor] = useState(false);

  return (
    <View style={[globalStyles.fondo, globalStyles.centrar]}>

      <View style={[globalStyles.contenedor, {flexDirection: 'row'}]}>

        <View style={[styles.caja, { backgroundColor: 'red' }]}/>
        <View style={[styles.caja, color ? styles.cajaTrue : styles.cajaFalse]}>
        
          <TouchableOpacity style={styles.boton} onPress={() => setColor(!color)}>
            <Text style={[styles.textoBoton, color ? styles.textoTrue : styles.textoFalse]}>CAMBIAR COLOR</Text>
          </TouchableOpacity>


        </View>
        <View style={[styles.caja, { backgroundColor: 'blue' }]}/>
        
        

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    caja: {
        display: "flex",
        justifyContent: 'center',
        alignItems: 'center',
        width: 160,
        height: 160,
        borderRadius: 8,
        margin: 10,
    },
    
    boton: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        padding: 0,
    },

    textoBoton: {
        fontWeight: 'bold',
        textAlign: 'center',
    },

    cajaTrue: {
        backgroundColor: 'green',
    },

    textoTrue: {
        color: 'white',
    },

    cajaFalse: {
        backgroundColor: 'yellow',
    },

    textoFalse: {
        color: 'black',
    },
});