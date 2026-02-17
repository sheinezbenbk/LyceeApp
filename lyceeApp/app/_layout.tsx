import { Stack, Tabs } from 'expo-router';

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="Liste" options={{ title: 'Lycées privés sous contrat de la ville de Paris' }}/>
      <Tabs.Screen name="Nombre" options={{ title: 'Le nombre de lycées de chacune des académies' }}/>
      <Tabs.Screen name="AcLyceePro" options={{ title: ' L\'académie possédant le plus de lycées professionnels' }}/>
      <Tabs.Screen name="Mail" options={{ title: 'Les adresses mail des lycée de l\'académie de Créteil' }}/>
      <Tabs.Screen name="Adresse" options={{ title: 'Adresses des lycées de Créteil, dont la mise à jour a eu lieu en 2026' }}/>
    </Tabs>
  );
}