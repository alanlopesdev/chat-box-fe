import { Tabs } from 'expo-router'

export default function TabLayout(){
  return(
    <Tabs
    screenOptions={{headerShown:false}}>
      <Tabs.Screen
      name='index'
      options={{title:"home"}}/>

      <Tabs.Screen name='exercises'
      options={{title:"exercises"}}>
      </Tabs.Screen>
    </Tabs>
  )
}