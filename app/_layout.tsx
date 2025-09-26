import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: 'Menu',
            title: 'Apresentação',
            drawerIcon: () => (
              <Ionicons name="menu" size={18} color="#895129" />
            ),
          }}
        />
        <Drawer.Screen
          name="form"
          options={{
            drawerLabel: 'Login',
            title: 'Login para o nosso App',
            drawerIcon: () => (
              <Ionicons name="log-in" size={18} color="#895129" />
            ),
          }}
        />
        <Drawer.Screen
          name="tabs"
          options={{
            drawerLabel: 'Cardapios',
            title: 'Opções de alimentos',
            drawerIcon: () => (
              <Ionicons name="restaurant" size={18} color="#895129" />
            ),
          }}
        />
        <Drawer.Screen
          name="download"
          options={{
            drawerLabel: 'DOWNLOADS',
            title: 'Downloads para nosso App',
            drawerIcon: () => (
              <Ionicons name="cafe" size={18} color="#895129" />
            ),
          }}
        />

      </Drawer>
    </GestureHandlerRootView>
  );
}
