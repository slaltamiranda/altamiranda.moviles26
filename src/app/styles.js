import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    fondo: { // Fondo de la aplicación
        backgroundColor: "#D2E5E2",
        height: "100%",
    },

    centrar: { // Centrar elementos
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    contenedor: { // Contenedor principal
        backgroundColor: "#4C857C",
        padding: 10,
        borderColor: "#2C5E54",
        borderWidth: 2,
        borderRadius: 10,
    },

    titulo: { // Estilo para el título
        color: "#09100F",
        fontSize: 20
    },

    texto: { // Estilo para el texto
        color: "#09100F",
        fontSize: 18,
    },

    link: { // Estilo para el enlace
        color: "#09100F",
        fontSize: 18,
        marginTop: 10,
    },

    cajaEnlace: { // Estilo para la caja que contiene el enlace
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#D2E5E2",
        borderRadius: 8,
        marginTop: 5,
        marginRight: 5,
        marginLeft: 5,
        padding: 5,
    },

    negrita: { // Estilo para el texto en negrita
        fontWeight: "bold",
    }
});