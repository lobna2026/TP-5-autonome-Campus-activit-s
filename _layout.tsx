
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerStyle: { backgroundColor: '#123C70',},
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#087E8B',
        tabBarInactiveTintColor: '#777777',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          headerTitle: 'CampusActivits',
        }}
      />

      <Tabs.Screen
        name="activites"
        options={{
          title: 'Activits',
          headerTitle: 'Liste des activits',
        }}
      />

      <Tabs.Screen
        name="infos"
        options={{
          title: 'Infos',
          headerTitle: 'Informations',
        }}
      />
    </Tabs>
  );
}
