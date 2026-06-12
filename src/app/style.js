import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    bg: { // Fondo de la aplicación
        backgroundColor: "#FF745C",
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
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
        fontSize: 25,
        fontWeight: "bold",
    },

    text: { // Estilo para el texto
        color: "#FFFFFF",
        fontSize: 18,
    },

});