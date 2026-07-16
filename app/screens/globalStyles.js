import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
    fondo: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#2E00A3",
        padding: 20
    },
    titulo: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    },
    texto: {
        fontSize: 16,
        color: 'white',
         marginVertical: 4
    },
    boton: {
        backgroundColor: '#4800FF',
        borderWidth: 2,
        borderColor: 'white',
        borderRadius: 5,
        marginVertical: 10,
        paddingHorizontal: 10,
    },
    botonTexto: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 10
    },
});
