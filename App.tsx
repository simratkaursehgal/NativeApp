// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import AddEmployeesScreen from "./screen/screen1"
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AddEmployeesScreen/>
//     </SafeAreaProvider>
      
    
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import DoctorAppointment from "./screen/screen2"
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <DoctorAppointment/>
//     </SafeAreaProvider>
      
    
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import UserProfile from "./screen/screen3"
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { Profiler } from 'react';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
    
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <UserProfile/>
//     </SafeAreaProvider>
      
    
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;

// App.jsx


// import React from "react";
// import NavigationApp from "./screen/NavigationApp"; // path check below

// function App() {
//   return <NavigationApp />;
// }

// export default App;



// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import NavigationApp from "./screen/NavigationApp"; 
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { Profiler } from 'react';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
    
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <NavigationApp/>
//     </SafeAreaProvider>
      
    
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;

// NavigationApp.tsx

// import React from 'react';
// import { View, Text } from 'react-native';

// const NavigationApp = () => {
//   return (
//     <View style={{ flex: 1, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center' }}>
//       <Text style={{ fontSize: 24 }}>NavigationApp is working ✅</Text>
//     </View>
//   );
// };

// export default NavigationApp;

// import React from 'react';
// import { StatusBar, useColorScheme } from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// import HomeScreen from './screen/HomeScreen';
// import ProfileScreen from './screen/ProfileScreen';
// import SettingsScreen from './screen/SettingsScreen';
// import { createDrawerNavigator } from '@react-navigation/drawer';


// const Tab = createBottomTabNavigator();

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <NavigationContainer>
//         <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//         <Tab.Navigator>
//           <Tab.Screen name="Home" component={HomeScreen} />
//           <Tab.Screen name="Profile" component={ProfileScreen} />
//           <Tab.Screen name="Settings" component={SettingsScreen} />
//           <Tab.Screen name ="Settings " component = {}/>
//           </>
        
//       </NavigationContainer>
//     </SafeAreaProvider>
//   );
// }


// export default App;


// import 'react-native-gesture-handler';
// import React from 'react';
// import { StatusBar, useColorScheme } from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { Ionicons } from '@expo/vector-icons';

// import HomeScreen from './screen/HomeScreen';
// import ProfileScreen from './screen/ProfileScreen';
// import SettingsScreen from './screen/SettingsScreen';

// const Tab = createBottomTabNavigator();

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <NavigationContainer>
//         <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        
//         <Tab.Navigator
//           screenOptions={({ route }) => ({
          
//             tabBarIcon: ({ focused, color, size }) => {
//               let iconName;

//               if (route.name === 'Home') {
//                 iconName = focused ? 'home' : 'home-outline';
//               } else if (route.name === 'Profile') {
//                 iconName = focused ? 'person' : 'person-outline';
//               } else if (route.name === 'Settings') {
//                 iconName = focused ? 'settings' : 'settings-outline';
//               }

//               return <Ionicons name={iconName} size={size} color={color} />;
//             },
            
            
//             tabBarActiveTintColor: '#4A90E2',
//             tabBarInactiveTintColor: 'gray',
//             tabBarStyle: {
//               backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
//               borderTopWidth: 1,
//               borderTopColor: isDarkMode ? '#333' : '#e0e0e0',
//               height: 60,
//               paddingBottom: 8,
//               paddingTop: 8,
//             },
//             tabBarLabelStyle: {
//               fontSize: 12,
//               fontWeight: '600',
//             },
           
//             headerStyle: {
//               backgroundColor: isDarkMode ? '#1a1a1a' : '#4A90E2',
//             },
//             headerTintColor: isDarkMode ? '#fff' : '#fff',
//             headerTitleStyle: {
//               fontWeight: 'bold',
//               fontSize: 18,
//             },
//           })}
//         >
//           <Tab.Screen 
//             name="Home" 
//             component={HomeScreen}
//             options={{
//               title: 'Home',
//               tabBarBadge: 3, 
//             }}
//           />
//           <Tab.Screen 
//             name="Profile" 
//             component={ProfileScreen}
//             options={{
//               title: 'My Profile',
//             }}
//           />
//           <Tab.Screen 
//             name="Settings" 
//             component={SettingsScreen}
//             options={{
//               title: 'Settings',
//             }}
//           />
//         </Tab.Navigator>

//       </NavigationContainer>
//     </SafeAreaProvider>
//   );
// }

// export default App;

import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import MainTabs from './Navigation/MainTabs';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}