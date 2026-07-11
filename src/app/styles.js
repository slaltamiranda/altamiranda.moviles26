import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    fondo: { // Fondo de la aplicación
        backgroundColor: "#D2E5E2",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },

    contenedor: { // Contenedor principal
        backgroundColor: "#4C857C",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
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

    negrita: { // Estilo para el texto en negrita
        fontWeight: "bold",
    },

    
});