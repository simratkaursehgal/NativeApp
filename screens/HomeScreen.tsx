import React from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { doctors, categories } from '../data/doctors';
import { styles } from '../styles/styles';

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.profileSection}
            onPress={() => navigation.navigate('Profile')}
          >
            <View style={styles.profileImage}>
              <Text style={styles.profileEmoji}>👤</Text>
            </View>
            <View>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.nameText}>Simrat Sehgal!</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchContainer}>
            <TextInput
              placeholder="Search doctor"
              placeholderTextColor="#999"
              style={styles.searchInput}
            />
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.showAll}>Show All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <TouchableOpacity 
                key={category.id} 
                style={styles.categoryCard}
                activeOpacity={0.7}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top doctors</Text>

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
                    {doctor.rating} ({doctor.reviews} Reviews)
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}