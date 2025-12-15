import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../styles/styles';

export default function DoctorDetailsScreen({ route, navigation }: any) {
  const { doctor } = route.params;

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

        <View style={styles.detailsCard}>
          <View style={styles.doctorImageLarge}>
            <Text style={styles.doctorEmojiLarge}>{doctor.emoji}</Text>
          </View>
          <Text style={styles.doctorNameLarge}>{doctor.name}</Text>
          <Text style={styles.doctorSpecialityLarge}>{doctor.speciality}</Text>
          
          <View style={styles.ratingContainerLarge}>
            <Text style={styles.starIcon}>⭐</Text>
            <Text style={styles.ratingTextLarge}>
              {doctor.rating} ({doctor.reviews} Reviews)
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{doctor.experience}</Text>
            <Text style={styles.statLabel}>Experience</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{doctor.patients}</Text>
            <Text style={styles.statLabel}>Patients</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{doctor.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Doctor</Text>
          <Text style={styles.aboutText}>{doctor.about}</Text>
        </View>

        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.bookButton}
            onPress={() => navigation.navigate('BookingForm', { doctor })}
          >
            <Text style={styles.bookButtonText}>Book Appointment</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}