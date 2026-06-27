import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    fondo: { // Fondo de la aplicación
        backgroundColor: "#FF745C",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
    },

    container: { // Contenedor principal
        backgroundColor: "#FF4D2E",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        borderRadius: 10,
    },

    title: { // Estilo para el título
        color: "#FFFFFF",
        fontSize: 20
    },

    text: { // Estilo para el texto
        color: "#FFFFFF",
        fontSize: 18,
    },

    link: { // Estilo para el enlace
        color: "#FFFFFF",
        fontSize: 18,
        marginTop: 10,
    },

    negrita: { // Estilo para el texto en negrita
        fontWeight: "bold",
    },
});