
import React from "react"; 
import { useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from "react-native"
import {SafeAreaView} from "react-native-safe-area-context";
import {NavigationContainer} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const doctors = [ 
  {
   id: 101,
    name: "Dr. Saffran Sehgal", 
    speciality : "Cardiologist", 
    rating: 4.8, 
    reviews: 40, 
    emoji: "👨‍⚕️",
    experience: "10 years",
    patients: "1000+",
    about: "Specialized in heart diseases and cardiac care with extensive experience in interventional cardiology."
  },

  {
    id: 102,
    name: "Dr. Rakshniya Magotra", 
    speciality: "Neurologist", 
    rating: 4.6, 
    reviews: 36, 
    emoji: "👩‍⚕️",
    experience: "8 years",
    patients: "800+",
    about: "Expert in treating neurological disorders, brain diseases, and nervous system conditions."
  }
]

const categories = [ 
  { id: 1, name: "Consultation", icon: "👥"},
  { id: 2, name: "Dentist", icon: "🦷"},
  { id: 3, name: "Cardiologist", icon: "❤️" },
  { id: 4, name: "Hospital", icon: "🏥" },
  { id: 5, name: "Emergency", icon: "🚑" },
  { id: 6, name: "Laboratory", icon: "🔬" },
]


function LoginScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loginContainer}>
        <Text style={styles.loginEmoji}>🏥</Text>
        <Text style={styles.loginTitle}>Doctor Appointment</Text>
        <Text style={styles.loginSubtitle}>Login to continue</Text>

        <View style={styles.loginForm}>
          <TextInput
            style={styles.formInput}
            placeholder="Email"
            placeholderTextColor="#999"
          />
          <TextInput
            style={styles.formInput}
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry
          />

          <TouchableOpacity 
            style={styles.bookButton}
            onPress={() => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Main' }],
              });
            }}
          >
            <Text style={styles.bookButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

function HomeScreen({ navigation }) {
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



function DoctorsScreen({ navigation }) {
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

function DoctorDetailsScreen({ route, navigation }) {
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

function BookingFormScreen({ route, navigation }) {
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

function BookingSuccessScreen({ route, navigation }) {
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


function AppointmentScreen({ navigation }) {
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
                <Text style={styles.doctorEmoji}>👨‍⚕️</Text>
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
                <Text style={styles.doctorEmoji}>👩‍⚕️</Text>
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

function ProfileScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>My Profile</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.profileCard}>
            <View style={styles.profileImageLarge}>
              <Text style={styles.profileEmojiLarge}>👤</Text>
            </View>
            <Text style={styles.profileNameLarge}>Simrat Sehgal</Text>
            <Text style={styles.profileEmail}>simrat.sehgal@email.com</Text>
          </View>

          <View style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuIcon}>📝</Text>
              <Text style={styles.menuText}>Edit Profile</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuIcon}>📋</Text>
              <Text style={styles.menuText}>Medical History</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuIcon}>⚙️</Text>
              <Text style={styles.menuText}>Settings</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuIcon}>❓</Text>
              <Text style={styles.menuText}>Help & Support</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'LoginScreen' }],
                });
              }}
            >
              <Text style={styles.menuIcon}>🚪</Text>
              <Text style={styles.menuText}>Logout</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}


function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="BookingForm" component={BookingFormScreen} />
      <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} />
    </Stack.Navigator>
  );
}

function DoctorsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DoctorsMain" component={DoctorsScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="BookingForm" component={BookingFormScreen} />
      <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} />
    </Stack.Navigator>
  );
}


function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#FFFFFF',
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Doctors" 
        component={DoctorsStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>👨‍⚕️</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Appointment" 
        component={AppointmentScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>📅</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}


export default function DoctorAppointment() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },


  loginContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  loginEmoji: {
    fontSize: 60,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 10,
    color: "#222",
  },
  loginSubtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
  },
  loginForm: {
    width: "100%",
  },
  formInput: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#DDD",
  },

   header: {
  backgroundColor: "#5B7FDB",   
  paddingHorizontal: 20,
  paddingTop: 35,
  paddingBottom: 35,          
  borderBottomLeftRadius: 25,
  borderBottomRightRadius: 25,
  },

  profileSection: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 20,
  },

  profileImage: {
  width: 55,
  height: 55,
  borderRadius: 35,
  backgroundColor: "#E8E8E8",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 12,
},

  profileEmoji: {
  fontSize: 28,
  },

  welcomeText: {
  fontSize: 20,
  color: "white",        
  fontWeight: "600",
  },

  nameText: {
  fontSize: 16,
  color: "white",        
  marginTop: 2,
  },


  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EEE",
    marginTop: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  searchIcon: {
    fontSize: 20,
    marginLeft: 8,
  },

  section: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },
  showAll: {
    fontSize: 14,
    color: "#007AFF",
  },

  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "30%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: 18,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "600",
  },

  doctorCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  doctorImage: {
    width: 48,
    height: 48,
    borderRadius: 50,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  doctorEmoji: {
    fontSize: 26,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },
  doctorSpeciality: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  starIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    color: "#444",
  },

 
  detailsHeader: {
    padding: 20,
  },
  backButtonText: {
    fontSize: 16,
    color: "#007AFF",
  },
  detailsCard: {
    alignItems: "center",
    paddingVertical: 20,
  },
  doctorImageLarge: {
    width: 100,
    height: 100,
    borderRadius: 80,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },
  doctorEmojiLarge: {
    fontSize: 50,
  },
  doctorNameLarge: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 10,
    color: "#222",
  },
  doctorSpecialityLarge: {
    fontSize: 18,
    color: "#666",
  },
  ratingContainerLarge: {
    flexDirection: "row",
    marginTop: 8,
  },
  ratingTextLarge: {
    fontSize: 16,
    marginLeft: 5,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 15,
  },
  statBox: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
  },

  aboutText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
  },

  
  bookingDoctorCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#EEE",
  },

  formSection: {
    marginBottom: 18,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  formTextArea: {
    height: 100,
    textAlignVertical: "top",
  },


  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  successEmoji: {
    fontSize: 60,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 10,
  },
  successMessage: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },
  successCard: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 18,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  successRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  successLabel: {
    fontSize: 16,
    color: "#666",
  },
  successValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },

  bookButton: {
    width: "100%",
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  bookButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  secondaryButton: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#007AFF",
    marginTop: 12,
  },
  secondaryButtonText: {
    color: "#007AFF",
  },
  appointmentCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  appointmentDate: {
    fontWeight: "600",
    color: "#333",
  },
  appointmentTime: {
    color: "#007AFF",
  },
  appointmentDoctor: {
    flexDirection: "row",
    marginTop: 12,
    marginBottom: 12,
  },
  appointmentButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 12,
  },
  appointmentButtonText: {
    textAlign: "center",
    color: "#FFF",
    fontWeight: "600",
  },

  screenHeader: {
    padding: 20,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  profileCard: {
    alignItems: "center",
    paddingVertical: 20,
  },
  profileImageLarge: {
    width: 90,
    height: 90,
    borderRadius: 80,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  profileEmojiLarge: {
    fontSize: 40,
  },
  profileNameLarge: {
    fontSize: 20,
    fontWeight: "700",
  },
  profileEmail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  menuCard: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  menuIcon: {
    fontSize: 22,
    width: 30,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  menuArrow: {
    fontSize: 20,
    color: "#AAA",
  },

  tabBar: {
    backgroundColor: "#007AFF",
    paddingBottom: 8,
    height: 60,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.7,
  },
  tabIconActive: {
    opacity: 1,
  },
  tabBarLabel: {
    fontSize: 12,
  },

  /* ===================== MISC ===================== */
  addButton: {
    backgroundColor: "#FFF",
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#007AFF",
    marginTop: 10,
  },
  addButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
