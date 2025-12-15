import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { doctors } from '../data/doctors';
import { styles } from '../styles/styles';

export default function DoctorsScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>All Doctors</Text>
        </View>

        <View style={styles.section}>
          {doctors.map((doctor) => (
            <TouchableOpacity 
              key={doctor.id} 
              style={styles.doctorCard}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('DoctorDetails', { doctor })}
            >
              <View style={styles.doctorImage}>
                <Text style={styles.doctorEmoji}>{doctor.emoji}</Text>
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSpeciality}>{doctor.speciality}</Text>
                <View style={styles.ratingContainer}>
                  <Text style={styles.starIcon}>⭐</Text>
                  <Text style={styles.ratingText}>
                    {doctor.rating}({doctor.reviews} Reviews)
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Find More Doctors</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}