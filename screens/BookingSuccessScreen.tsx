import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../styles/styles';

export default function BookingSuccessScreen({ route, navigation }: any) {
  const { doctor, date, time } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.successContainer}>
        <Text style={styles.successEmoji}>✅</Text>
        <Text style={styles.successTitle}>Booking Confirmed!</Text>
        <Text style={styles.successMessage}>
          Your appointment has been successfully booked
        </Text>

        <View style={styles.successCard}>
          <View style={styles.successRow}>
            <Text style={styles.successLabel}>Doctor:</Text>
            <Text style={styles.successValue}>{doctor.name}</Text>
          </View>
          <View style={styles.successRow}>
            <Text style={styles.successLabel}>Date:</Text>
            <Text style={styles.successValue}>{date}</Text>
          </View>
          <View style={styles.successRow}>
            <Text style={styles.successLabel}>Time:</Text>
            <Text style={styles.successValue}>{time}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.bookButton}
          onPress={() => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'HomeMain' }],
            });
          }}
        >
          <Text style={styles.bookButtonText}>Back to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.bookButton, styles.secondaryButton]}
          onPress={() => {
            navigation.navigate('Appointment');
          }}
        >
          <Text style={[styles.bookButtonText, styles.secondaryButtonText]}>
            View My Appointments
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}