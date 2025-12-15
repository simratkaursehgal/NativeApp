import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { doctors } from '../data/doctors';
import { styles } from '../styles/styles';

export default function AppointmentScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>My Appointments</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.appointmentCard}>
            <View style={styles.appointmentHeader}>
              <Text style={styles.appointmentDate}>Today, Dec 03</Text>
              <Text style={styles.appointmentTime}>10:00 AM</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.appointmentDoctor}
              onPress={() => navigation.navigate('DoctorDetails', { doctor: doctors[0] })}
            >
              <View style={styles.doctorImage}>
                <Text style={styles.doctorEmoji}>👩‍⚕️</Text>
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>Dr. Saffran Sehgal</Text>
                <Text style={styles.doctorSpeciality}>Cardiologist</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.appointmentButton}>
              <Text style={styles.appointmentButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.appointmentCard}>
            <View style={styles.appointmentHeader}>
              <Text style={styles.appointmentDate}>Tomorrow, Dec 04</Text>
              <Text style={styles.appointmentTime}>02:30 PM</Text>
            </View>
            <TouchableOpacity 
              style={styles.appointmentDoctor}
              onPress={() => navigation.navigate('DoctorDetails', { doctor: doctors[1] })}
            >
              <View style={styles.doctorImage}>
                <Text style={styles.doctorEmoji}>👨‍⚕️</Text>
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>Dr. Rakshniya Magotra</Text>
                <Text style={styles.doctorSpeciality}>Neurologist</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.appointmentButton}>
              <Text style={styles.appointmentButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>

          

          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Book New Appointment</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

//concepts like building block even if we dont use them directly in this file 