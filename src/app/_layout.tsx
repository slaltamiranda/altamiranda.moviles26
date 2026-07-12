import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen 
        name="index" 
        options={{ title: 'Inicio' }} 
      />
      <Tabs.Screen 
        name="perfil" 
        options={{ title: 'Mi Perfil' }} 
      />
      <Tabs.Screen 
        name="saludo" 
        options={{ title: 'Saludo' }} 
      />
      <Tabs.Screen 
        name="cajas" 
        options={{ title: 'Cajas' }} 
      />
      <Tabs.Screen 
        name="formulario" 
        options={{ title: 'Formulario' }} 
      />
      <Tabs.Screen 
        name="styles"
        options={{ 
          href: null
        }} 
      />
    </Tabs>
  );
}