import { Ionicons } from '@expo/vector-icons';
import { Tabs, useNavigation } from 'expo-router';
export default function Layout(props: any) {
    const nav: any = useNavigation()

    function icone(nome: any) {
        return (props: any) => (
            <Ionicons name={nome} size={18} color={props.focused ? '#3A98FF' : '#000'} />
        )
    }

    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Populares',
                    tabBarIcon: icone('star'),
                }}
            />

            <Tabs.Screen
                name="tradicionais"
                options={{
                    title: 'Tradicionais',
                    tabBarIcon: icone('home'),
                }}
            />
            <Tabs.Screen
                name="drinks"
                options={{
                    title: 'Bebidas',
                    tabBarIcon: icone('wine'),
                }}
            />
            <Tabs.Screen
                name="sobremesas"
                options={{
                    title: 'Sobremesas',
                    tabBarIcon: icone('ice-cream'),
                }}
            />
            <Tabs.Screen
                name="config"
                options={{
                    title: 'Configurações',
                    tabBarIcon: icone('settings-outline'),
                }}
            />
            <Tabs.Screen
                name="op"
                options={{
                    title: 'Opções',
                    tabBarIcon: icone('menu'),
                }}
                listeners={{
                    tabPress: (e) => {
                        e.preventDefault()
                        nav?.openDrawer()
                    },
                }}
            />
        </Tabs>
    )
}
