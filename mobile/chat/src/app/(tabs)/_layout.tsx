import { Tabs } from "expo-router";


export default function TabLayout(){
    return(
        <Tabs>
            
            <Tabs.Screen  name="dashboard" options={{
                title:"Dashboard",
                headerTitle:"Dashboard Screen"
            }} />
            <Tabs.Screen name="chats" options={{
                title:"Chats",
                headerTitle:"Chats Screen"
            }} />
            <Tabs.Screen name="profile"
             options={{
                title:"Profile",
                headerTitle:"Profile Screen"
             }}
            />

            
        </Tabs>
    )
}