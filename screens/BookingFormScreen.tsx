import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../styles/styles';

export default function BookingFormScreen({ route, navigation }: any) {
  const { doctor } = route.params;
  const [selectedDate, setSelectedDate] = useState('Dec 05, 2025');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [reason, setReason] = useState('');
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.detailsHeader}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Book Appointment</Text>
          
          <View style={styles.bookingDoctorCard}>
            <View style={styles.doctorImage}>
              <Text style={styles.doctorEmoji}>{doctor.emoji}</Text>
            </View>
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <Text style={styles.doctorSpeciality}>{doctor.speciality}</Text>
            </View>
          </View>

          <View style={styles.formSection}>
            <Text style={styles.formLabel}>Select Date</Text>
            <TextInput
              style={styles.formInput}
              value={selectedDate}
              onChangeText={setSelectedDate}
            />
          </View>

          <View style={styles.formSection}>
            <Text style={styles.formLabel}>Select Time</Text>
            <TextInput
              style={styles.formInput}
              value={selectedTime}
              onChangeText={setSelectedTime}
            />
          </View>

          <View style={styles.formSection}>
            <Text style={styles.formLabel}>Reason for Visit</Text>
            <TextInput
              style={[styles.formInput, styles.formTextArea]}
              placeholder="Describe your symptoms..."
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              value={reason}
              onChangeText={setReason}
            />
          </View>

          <TouchableOpacity 
            style={styles.bookButton}
            onPress={() => {
              navigation.replace('BookingSuccess', { 
                doctor, 
                date: selectedDate, 
                time: selectedTime 
              });
            }}
          >
            <Text style={styles.bookButtonText}>Confirm Booking</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}