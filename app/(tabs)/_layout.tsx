import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from "expo-router";



export default function TabLayout() {
  return (
    <Tabs
          screenOptions={{
        tabBarActiveTintColor: '#ffd33d',
        //#c01424
        headerStyle: {
          backgroundColor: '#25292e',
        },
        headerShadowVisible: false,
        headerTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#25292e',
        },
      }}
    >
        <Tabs.Screen name="index" options={{
         title: 'Keuring',
         tabBarIcon: ({ color, focused }) => (
          <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
         )

      }} />
    </Tabs>
  );
}