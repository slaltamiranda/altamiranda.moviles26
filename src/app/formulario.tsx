import { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { globalStyles } from './styles';

export default function Formulario() {

  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");

  return (
    <View style={[globalStyles.fondo, globalStyles.centrar]}>
      
        <View style={[globalStyles.contenedor, globalStyles.centrar, { flexDirection: 'column'}]}>
            <Text style={styles.titulo}>Formulario</Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                <Text style={globalStyles.texto}>Nombre: </Text>
                <TextInput
                    style={styles.campo}
                    placeholder="Nombre"
                    value={nombre}
                    onChangeText={setNombre}
                />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                <Text style={globalStyles.texto}>Contraseña: </Text>
                <TextInput    
                    style={styles.campo}
                    placeholder="Contraseña"
                    secureTextEntry={true}
                    value={contraseña}
                    onChangeText={setContraseña}
                />
            </View>

            {nombre !== "" && contraseña !== "" && (
                <Text style={globalStyles.texto}>Hola, {nombre}</Text>
            )}
        </View>

    </View>
  );
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    campo: {
        backgroundColor: "white",
        borderRadius: 8,
        marginTop: 5,
        marginRight: 5,
        marginLeft: 5,
        padding: 5,
    },
});