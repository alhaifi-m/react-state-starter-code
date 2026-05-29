import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack 
  screenOptions={{
    headerStyle:{backgroundColor: '#038365'},
    headerTintColor: '#FFFFFF',
    headerTitleStyle: {fontWeight: 700},
  }}
  >
    <Stack.Screen name='index' options={{title: 'StateBasics'}}/>
  </Stack>
}
