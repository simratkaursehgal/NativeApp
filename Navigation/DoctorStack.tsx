import React from "react";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DoctorsScreen from '../screens/DoctorScreen';
import DoctorDetailsScreen from '../screens/DoctorDetailsScreen';
import BookingFormScreen from '../screens/BookingFormScreen';
import BookingSuccessScreen from '../screens/BookingSuccessScreen';

const Stack = createNativeStackNavigator();

export default function DoctorsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DoctorsMain" component={DoctorsScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="BookingForm" component={BookingFormScreen} />
      <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} />
    </Stack.Navigator>
  );
}