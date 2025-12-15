// AddEmployeesScreen.js
// This is the main screen component for adding employees manually

// import React, { useState } from 'react';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   ScrollView,
// } from 'react-native';

// const AddEmployeesScreen = () => {
//   // STATE - Store list of employees
//   const [employees, setEmployees] = useState<{position: any ;id:number, name:string}[]> ([]);

//   // FUNCTION - Handle adding a new employee
//   const handleAddEmployee = () => {
//     // Later we'll open a form here
//     console.log('Add Employee clicked');
//     // For now, let's add a dummy employee to test
//     const newEmployee = {
//       id: Date.now(),
//       name: `Employee ${employees.length + 1}`,
//       position: 'Developer'
//     };
//     setEmployees([...employees, newEmployee]);
//   };

//   // FUNCTION - Handle confirm button
//   const handleConfirm = () => {
//     console.log('Confirm clicked with employees:', employees);
//   };

//   // FUNCTION - Handle back button
//   const handleBack = () => {
//     console.log('Back button clicked');
//     // Navigation will go here
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* STATUS BAR - Controls the top bar color */}
//       <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

//       {/* HEADER */}
//       <View style={styles.header}>
//         {/* Back Button */}
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <Text style={styles.backArrow}>←</Text>
//         </TouchableOpacity>
        
//         {/* Header Title */}
//         <Text style={styles.headerTitle}>Add employees manually</Text>
//       </View>

//       {/* MAIN CONTENT - Scrollable */}
//       <ScrollView 
//         style={styles.content}
//         contentContainerStyle={styles.contentContainer}
//       >
//         {/* Title Section */}
//         <View style={styles.titleSection}>
//           <Text style={styles.mainTitle}>Employees Details</Text>
//           <Text style={styles.subtitle}>
//             Enter the employees below one by one
//           </Text>
//         </View>

//         {/* Add Employee Button */}
//         <TouchableOpacity 
//           style={styles.addButton}
//           onPress={handleAddEmployee}
//         >
//           <Text style={styles.addButtonText}>Add Employee</Text>
//           <View style={styles.plusIcon}>
//             <Text style={styles.plusText}>+</Text>
//           </View>
//         </TouchableOpacity>

//         {/* Employee List - Will show added employees */}
//         <View style={styles.employeeList}>
//           {employees.map((employee) => (
//             <View key={employee.id} style={styles.employeeCard}>
//               <View style={styles.employeeInfo}>
//                 <View style={styles.avatar}>
//                   <Text style={styles.avatarText}>
//                     {employee.name.charAt(0)}
//                   </Text>
//                 </View>
//                 <View>
//                   <Text style={styles.employeeName}>{employee.name}</Text>
//                   <Text style={styles.employeePosition}>
//                     {employee.position}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           ))}
//         </View>
//       </ScrollView>

//       {/* BOTTOM BUTTON - Fixed at bottom */}
//       <View style={styles.bottomContainer}>
//         <TouchableOpacity 
//           style={[
//             styles.confirmButton,
//             employees.length === 0 && styles.confirmButtonDisabled
//           ]}
//           onPress={handleConfirm}
//           disabled={employees.length === 0}
//         >
//           <Text style={[
//             styles.confirmButtonText,
//             employees.length === 0 && styles.confirmButtonTextDisabled
//           ]}>
//             Confirm & Add
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// };

// // STYLES - All styling in one place
// const styles = StyleSheet.create({
//   // CONTAINER - Main wrapper
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },

//   // HEADER STYLES
//   header: {
//     backgroundColor: '#FFFFFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E5E5',
//   },
//   backButton: {
//     padding: 8,
//     marginRight: 8,
//   },
//   backArrow: {
//     fontSize: 24,
//     color: '#000000',
//   },
//   headerTitle: {
//     fontSize: 16,
//     color: '#000000',
//     fontWeight: '400',
//   },

//   // CONTENT STYLES
//   content: {
//     flex: 1,
//   },
//   contentContainer: {
//     padding: 24,
//     paddingBottom: 100, // Space for bottom button
//   },

//   // TITLE SECTION
//   titleSection: {
//     marginBottom: 16,
//   },
//   mainTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#000000',
//     marginBottom: 4,
//   },
//   subtitle: {
//     fontSize: 14,
//     color: '#666666',
//   },

//   // ADD BUTTON STYLES
//   addButton: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 2,
//     borderColor: '#1E3A8A', // Dark blue
//     borderRadius: 8,
//     paddingVertical: 14,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 16,
//   },
//   addButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#1E3A8A',
//     marginRight: 8,
//   },
//   plusIcon: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: '#1E3A8A',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   plusText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#1E3A8A',
//     marginTop: -2, // Adjust for visual centering
//   },

//   // EMPLOYEE LIST STYLES
//   employeeList: {
//     marginTop: 8,
//   },
//   employeeCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: '#E5E5E5',
//   },
//   employeeInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   avatar: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     backgroundColor: '#E0E7FF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },
//   avatarText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#1E3A8A',
//   },
//   employeeName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 2,
//   },
//   employeePosition: {
//     fontSize: 14,
//     color: '#666666',
//   },

//   // BOTTOM BUTTON STYLES
//   bottomContainer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: '#F5F5F5',
//     paddingHorizontal: 24,
//     paddingVertical: 16,
//     paddingBottom: 24,
//   },
//   confirmButton: {
//     backgroundColor: '#1E3A8A',
//     borderRadius: 8,
//     paddingVertical: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   confirmButtonDisabled: {
//     backgroundColor: '#D1D5DB', // Gray when disabled
//   },
//   confirmButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFFFFF',
//   },
//   confirmButtonTextDisabled: {
//     color: '#9CA3AF',
//   },
// });

// export default AddEmployeesScreen;

// import React, { useState } from 'react';

// const doctorsData = [
//   {
//     id: 1,
//     name: 'Dr. Olivia Wilson',
//     specialty: 'Physiotherapy',
//     rating: 4.9,
//     reviews: 57,
//     available: true
//   },
//   {
//     id: 2,
//     name: 'Dr. Jonathan Patterson',
//     specialty: 'Internal Medicine',
//     rating: 4.9,
//     reviews: 37,
//     available: true
//   },
//   {
//     id: 3,
//     name: 'Dr. Sarah Chen',
//     specialty: 'Cardiology',
//     rating: 4.8,
//     reviews: 42,
//     available: false
//   },
//   {
//     id: 4,
//     name: 'Dr. Michael Brown',
//     specialty: 'Dentistry',
//     rating: 4.7,
//     reviews: 65,
//     available: true
//   }
// ];

// const categories = [
//   { id: 1, name: 'Consultation', icon: '👥' },
//   { id: 2, name: 'Dentist', icon: '🦷' },
//   { id: 3, name: 'Cardiologist', icon: '❤️' },
//   { id: 4, name: 'Hospital', icon: '🏥' },
//   { id: 5, name: 'Emergency', icon: '🚑' },
//   { id: 6, name: 'Laboratory', icon: '🔬' }
// ];

// export default function DoctorAppointmentApp() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const [activeTab, setActiveTab] = useState('home');

//   const filteredDoctors = doctorsData.filter(doctor => {
//     const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesCategory = !selectedCategory || doctor.specialty.toLowerCase().includes(selectedCategory.toLowerCase());
//     return matchesSearch && matchesCategory;
//   });

//   const bookAppointment = (doctor) => {
//     const newAppointment = {
//       id: Date.now(),
//       doctor: doctor,
//       date: new Date().toLocaleDateString(),
//       time: '10:00 AM',
//       status: 'Scheduled'
//     };
//     setAppointments([...appointments, newAppointment]);
//     alert(`Appointment booked with ${doctor.name}`);
//   };

//   const cancelAppointment = (appointmentId) => {
//     setAppointments(appointments.filter(apt => apt.id !== appointmentId));
//     alert('Appointment cancelled');
//   };

//   const renderHome = () => (
//     <div style={{ padding: '20px' }}>
//       <h2>Welcome Dani Martinez</h2>
      
//       <input
//         type="text"
//         placeholder="Search doctor"
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//         style={{ width: '100%', padding: '10px', marginBottom: '20px', fontSize: '16px' }}
//       />

//       <div style={{ marginBottom: '30px' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
//           <h3>Categories</h3>
//           <button onClick={() => setSelectedCategory(null)} style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}>Show All</button>
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
//           {categories.map(cat => (
//             <button
//               key={cat.id}
//               onClick={() => setSelectedCategory(cat.name)}
//               style={{
//                 padding: '15px',
//                 border: selectedCategory === cat.name ? '2px solid blue' : '1px solid #ddd',
//                 borderRadius: '8px',
//                 background: selectedCategory === cat.name ? '#e3f2fd' : 'white',
//                 cursor: 'pointer'
//               }}
//             >
//               <div style={{ fontSize: '30px' }}>{cat.icon}</div>
//               <div style={{ fontSize: '12px', marginTop: '5px' }}>{cat.name}</div>
//             </button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <h3>Top Doctors</h3>
//         {filteredDoctors.map(doctor => (
//           <div key={doctor.id} style={{ 
//             padding: '15px', 
//             marginBottom: '10px', 
//             border: '1px solid #ddd', 
//             borderRadius: '8px',
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center'
//           }}>
//             <div>
//               <h4 style={{ margin: '0 0 5px 0' }}>{doctor.name}</h4>
//               <p style={{ margin: '0 0 5px 0', color: '#666', fontSize: '14px' }}>Consultant - {doctor.specialty}</p>
//               <p style={{ margin: 0, fontSize: '14px' }}>⭐ {doctor.rating} ({doctor.reviews} Reviews)</p>
//               {!doctor.available && <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 0' }}>Not Available</p>}
//             </div>
//             <button
//               onClick={() => bookAppointment(doctor)}
//               disabled={!doctor.available}
//               style={{
//                 padding: '10px 20px',
//                 background: doctor.available ? 'blue' : '#ccc',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '5px',
//                 cursor: doctor.available ? 'pointer' : 'not-allowed'
//               }}
//             >
//               Book
//             </button>
//           </div>
//         ))}
//         {filteredDoctors.length === 0 && (
//           <p style={{ textAlign: 'center', color: '#666' }}>No doctors found</p>
//         )}
//       </div>
//     </div>
//   );

//   const renderDoctors = () => (
//     <div style={{ padding: '20px' }}>
//       <h2>All Doctors</h2>
//       <input
//         type="text"
//         placeholder="Search by name or specialty"
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//         style={{ width: '100%', padding: '10px', marginBottom: '20px', fontSize: '16px' }}
//       />
//       {filteredDoctors.map(doctor => (
//         <div key={doctor.id} style={{ 
//           padding: '15px', 
//           marginBottom: '10px', 
//           border: '1px solid #ddd', 
//           borderRadius: '8px'
//         }}>
//           <h4>{doctor.name}</h4>
//           <p>{doctor.specialty}</p>
//           <p>⭐ {doctor.rating} ({doctor.reviews} Reviews)</p>
//           <button
//             onClick={() => bookAppointment(doctor)}
//             disabled={!doctor.available}
//             style={{
//               padding: '10px 20px',
//               background: doctor.available ? 'blue' : '#ccc',
//               color: 'white',
//               border: 'none',
//               borderRadius: '5px',
//               cursor: doctor.available ? 'pointer' : 'not-allowed'
//             }}
//           >
//             {doctor.available ? 'Book Appointment' : 'Not Available'}
//           </button>
//         </div>
//       ))}
//     </div>
//   );

//   const renderAppointments = () => (
//     <div style={{ padding: '20px' }}>
//       <h2>My Appointments</h2>
//       {appointments.length === 0 ? (
//         <p style={{ textAlign: 'center', color: '#666', marginTop: '50px' }}>No appointments scheduled</p>
//       ) : (
//         appointments.map(apt => (
//           <div key={apt.id} style={{ 
//             padding: '15px', 
//             marginBottom: '10px', 
//             border: '1px solid #ddd', 
//             borderRadius: '8px'
//           }}>
//             <h4>{apt.doctor.name}</h4>
//             <p>{apt.doctor.specialty}</p>
//             <p>Date: {apt.date}</p>
//             <p>Time: {apt.time}</p>
//             <p style={{ color: 'green' }}>Status: {apt.status}</p>
//             <button
//               onClick={() => cancelAppointment(apt.id)}
//               style={{
//                 padding: '10px 20px',
//                 background: 'red',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '5px',
//                 cursor: 'pointer'
//               }}
//             >
//               Cancel Appointment
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );

//   const renderProfile = () => (
//     <div style={{ padding: '20px' }}>
//       <h2>Profile</h2>
//       <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', marginTop: '20px' }}>
//         <h3>Dani Martinez</h3>
//         <p>Email: dani.martinez@email.com</p>
//         <p>Phone: +1 234 567 8900</p>
//         <p>Location: Ludhiana, Punjab, IN</p>
//         <p>Total Appointments: {appointments.length}</p>
//         <button style={{
//           marginTop: '20px',
//           padding: '10px 20px',
//           background: 'blue',
//           color: 'white',
//           border: 'none',
//           borderRadius: '5px',
//           cursor: 'pointer'
//         }}>
//           Edit Profile
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div style={{ maxWidth: '500px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
//       <div style={{ minHeight: '600px' }}>
//         {activeTab === 'home' && renderHome()}
//         {activeTab === 'doctors' && renderDoctors()}
//         {activeTab === 'appointments' && renderAppointments()}
//         {activeTab === 'profile' && renderProfile()}
//       </div>

//       {/* Bottom Navigation */}
//       <div style={{
//         position: 'fixed',
//         bottom: 0,
//         left: '50%',
//         transform: 'translateX(-50%)',
//         width: '100%',
//         maxWidth: '500px',
//         display: 'flex',
//         justifyContent: 'space-around',
//         padding: '15px 0',
//         background: 'blue',
//         borderTop: '1px solid #ddd'
//       }}>
//         <button
//           onClick={() => setActiveTab('home')}
//           style={{
//             background: 'none',
//             border: 'none',
//             color: activeTab === 'home' ? 'white' : '#ccc',
//             cursor: 'pointer',
//             fontSize: '12px'
//           }}
//         >
//           🏠<br/>Home
//         </button>
//         <button
//           onClick={() => setActiveTab('doctors')}
//           style={{
//             background: 'none',
//             border: 'none',
//             color: activeTab === 'doctors' ? 'white' : '#ccc',
//             cursor: 'pointer',
//             fontSize: '12px'
//           }}
//         >
//           👨‍⚕️<br/>Doctors
//         </button>
//         <button
//           onClick={() => setActiveTab('appointments')}
//           style={{
//             background: 'none',
//             border: 'none',
//             color: activeTab === 'appointments' ? 'white' : '#ccc',
//             cursor: 'pointer',
//             fontSize: '12px'
//           }}
//         >
//           📅<br/>Appointment
//         </button>
//         <button
//           onClick={() => setActiveTab('profile')}
//           style={{
//             background: 'none',
//             border: 'none',
//             color: activeTab === 'profile' ? 'white' : '#ccc',
//             cursor: 'pointer',
//             fontSize: '12px'
//           }}
//         >
//           👤<br/>Profile
//         </button>
//       </div>
//     </div>
//   );
// }

//////////////////////////////////////


// import React from "react";
// import {useState} from "react";
// import {View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView} from "react-native";
// import {SafeAreaView} from "react-native-safe-area-context";

// const doctors = [
//     {
//         id: 101,
//         name: "Manjot Singh", 
//         speciality: "Urologist", 
//         rating: 4.7, 
//         Availability: true, 
//         emoji: "👨‍⚕️",
//     },
//     {
//         id:102, 
//         name: "Saffran Sehgal",
//         speciality: "Gynecologist",
//         rating: 4.8,
//         Availability: true, 
//         emoji: "👩‍⚕️" 
//     },
//     {
//         id:103, 
//         name: "Abheer Singh",
//         speciality: "Cardiologist", 
//         rating: 4.6, 
//         Availability: true, 
//         emoji: "👨‍⚕️" ,
//     },
//     {
//         id: 104, 
//         name:"Mantaaj Kaur", 
//         speciality: "Neurologist", 
//         rating: 4.2, 
//         Availability: false,
//         emoji: "👩‍⚕️",
//     },
// ];

// const categories = [
//     {id:1, name: "Consultation", icon: "👥"}, 
//     {id:2, name: "Neurologist", icon: "🧠"}, 
//     {id:3, name:" Gynoclogists", icon: " 🤰🏼"}, 
//     {id:4, name: "Laboratory", icon: "🔬"}, 
//     {id: 5, name: "Cardiologist", icon: "❤️"}, 
//     {id:6, name: "Emergency", icon: "🚑"}, 

// ]

// const DoctorAppointment = () => {
//     return (
//         <SafeAreaView style={{flex: 1, backgroundColor: "#f5f5f5"}}>
            
//             <ScrollView>

               
               
//                 <View style={{backgroundColor: "#5B9BD5", padding: 20, paddingTop: 50, paddingBottom: 30}}> 


//                     <Text style={{fontSize: 28, color: "white", fontWeight: "bold"}}>Welcome</Text>
//                     <Text style={{fontSize: 18, color: "white", marginTop: 5}}>Simrat Sehgal</Text> 
                    
//                 </View>


                
//                 <View style = {{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginTop: 20 }}> 
//                     <Text  style = {{fontSize: 20, fontWeight: "bold"}}> Categories </Text>
//                     <Text style={{fontSize: 16, color: '#5B9BD5'}}>Show All</Text>
//                      </View>

//                      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", paddingHorizontal: 20, marginTop: 15}}>
                        
//     {categories.map((category) => (
//         <View 
//             key={category.id} 
//             style={{ width: '30%', backgroundColor: 'white', padding: 15, borderRadius: 12, alignItems: 'center',marginBottom: 15, shadowColor: '#000',shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 }}
//         >
//             <Text style={{fontSize: 32, marginBottom: 8}}>{category.icon}</Text>
//             <Text style={{fontSize: 12, textAlign: 'center', color: '#666'}}>
//                 {category.name}
//             </Text>
//         </View>
//     ))}
// </View>



//  {doctors.map((doctor) => (
//       <View 
//         key={doctor.id}
//         style={{
//             backgroundColor: 'white', padding: 20, margin: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, shadowRadius: 4, 
//              elevation: 3 }}
//     >
//         <Text style={{fontSize: 20, fontWeight: 'bold', marginBottom: 8}}>
//             {doctor.emoji}{doctor.name}
//         </Text>
//         <Text style={{fontSize: 15, color: '#666', marginBottom: 5}}>
//             {doctor.speciality}
//         </Text>
//         <Text style={{fontSize: 15, marginBottom: 5}}>
//             ⭐ {doctor.rating}
//         </Text>
//         <Text style={{
//             fontSize: 15, 
//             color: doctor.Availability ? 'green' : 'red', 
//             fontWeight: '600'
//         }}>
//             {doctor.Availability ? 'Available' : 'Not Available'}
//         </Text>
//     </View>
// ))}
//             </ScrollView>

//         </SafeAreaView>
//     );
// };


// export default DoctorAppointment;



// import React from "react";
// import { View, Text, TextInput, ScrollView, Image, StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// const doctors = [
//   {
//     id: 101,
//     name: "Dr. Saffran",
//     speciality: "Consultant - Physiotherapy",
//     rating: 4.9,
//     reviews: 37,
//     emoji: "👩‍⚕️",
//   },
//   {
//     id: 102,
//     name: "Dr. Jot",
//     speciality: "Consultant - Internal Medicine",
//     rating: 4.9,
//     reviews: 37,
//     emoji: "👨‍⚕️",
//   },
// ];

// const categories = [
//   { id: 1, name: "Consultation", icon: "👥"},
//   { id: 2, name: "Dentist", icon: "🦷"},
//   { id: 3, name: "Cardiologist", icon: "❤️" },
//   { id: 4, name: "Hospital", icon: "🏥" },
//   { id: 5, name: "Emergency", icon: "🚑" },
//   { id: 6, name: "Laboratory", icon: "🔬" },
// ];

// const DoctorAppointment = () => {
//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView>
        
//         <View style={styles.header}>
         
//           <View style={styles.profileSection}>
//             <View style={styles.profileImage}>
//               <Text style={styles.profileEmoji}>👤</Text>
//             </View>
//             <View>
//               <Text style={styles.welcomeText}>Welcome</Text>
//               <Text style={styles.nameText}>Simrat Sehgal!</Text>
//             </View>
//           </View>
//           <View style={styles.searchContainer}>
//             <TextInput
//               placeholder="Search doctor"
//               placeholderTextColor="#999"
//               style={styles.searchInput}
//             />
//             <Text style={styles.searchIcon}>🔍</Text>
//           </View>
//         </View>

//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>Categories</Text>
//             <Text style={styles.showAll}>Show All</Text>
//           </View>

//           <View style={styles.categoriesGrid}>
//             {categories.map((category) => (
//               <View key={category.id} style={styles.categoryCard}>
//                 <Text style={styles.categoryIcon}>{category.icon}</Text>
//                 <Text style={styles.categoryName}>{category.name}</Text>
//               </View>
//             ))}
//           </View>
//         </View>

//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Top doctors</Text>

//           {doctors.map((doctor) => (
//             <View key={doctor.id} style={styles.doctorCard}>
//               <View style={styles.doctorImage}>
//                 <Text style={styles.doctorEmoji}>{doctor.emoji}</Text>
//               </View>
//               <View style={styles.doctorInfo}>
//                 <Text style={styles.doctorName}>{doctor.name}</Text>
//                 <Text style={styles.doctorSpeciality}>{doctor.speciality}</Text>
//                 <View style={styles.ratingContainer}>
//                   <Text style={styles.starIcon}>⭐</Text>
//                   <Text style={styles.ratingText}>
//                     {doctor.rating} ({doctor.reviews} Reviews)
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           ))}
//         </View>

//         <View style={{ height: 100 }} />
//       </ScrollView>

//       <View style={styles.bottomNav}>
//         <View style={styles.navItem}>
//           <Text style={styles.navIcon}>🏠</Text>
//           <Text style={styles.navLabel}>Home</Text>
//         </View>
//         <View style={styles.navItem}>
//           <Text style={styles.navIcon}>👨‍⚕️</Text>
//           <Text style={styles.navLabel}>Doctors</Text>
//         </View>
//         <View style={styles.navItem}>
//           <Text style={styles.navIcon}>📅</Text>
//           <Text style={styles.navLabel}>Appointment</Text>
//         </View>
//         <View style={styles.navItem}>
//           <Text style={styles.navIcon}>👤</Text>
//           <Text style={styles.navLabel}>Profile</Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F5F7",
//   },
//   header: {
//     backgroundColor: "#5B7FDB",
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 30,
//     borderBottomLeftRadius: 25,
//     borderBottomRightRadius: 25,
//   },
//   profileSection: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   profileImage: {
//     width: 55,
//     height: 55,
//     borderRadius: 30,
//     backgroundColor: "#E8E8E8",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//   },
//   profileEmoji: {
//     fontSize: 28,
//   },
//   welcomeText: {
//     fontSize: 20,
//     color: "white",
//     fontWeight: "600",
//   },
//   nameText: {
//     fontSize: 16,
//     color: "white",
//     marginTop: 2,
//   },
//   searchContainer: {
//     backgroundColor: "white",
//     borderRadius: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 15,
//     paddingVertical: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 15,
//     color: "#333",
//   },
//   searchIcon: {
//     fontSize: 20,
//     color: "#5B7FDB",
//   },
//   section: {
//     paddingHorizontal: 20,
//     marginTop: 25,
//   },
//   sectionHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 15,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#1A1A1A",
//   },
//   showAll: {
//     fontSize: 15,
//     color: "#666",
//   },
//   categoriesGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   categoryCard: {
//     width: "30%",
//     backgroundColor: "white",
//     borderRadius: 18,
//     padding: 16,
//     alignItems: "center",
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   categoryIcon: {
//     fontSize: 36,
//     marginBottom: 8,
//     opacity: 0.7,
//   },
//   categoryName: {
//     fontSize: 11,
//     textAlign: "center",
//     color: "#666",
//     lineHeight: 14,
//   },
//   doctorCard: {
//     backgroundColor: "white",
//     borderRadius: 18,
//     padding: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   doctorImage: {
//     width: 65,
//     height: 65,
//     borderRadius: 33,
//     backgroundColor: "#E8E8E8",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 15,
//   },
//   doctorEmoji: {
//     fontSize: 32,
//   },
//   doctorInfo: {
//     flex: 1,
//   },
//   doctorName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#1A1A1A",
//     marginBottom: 4,
//   },
//   doctorSpeciality: {
//     fontSize: 13,
//     color: "#666",
//     marginBottom: 6,
//   },
//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   starIcon: {
//     fontSize: 14,
//     marginRight: 4,
//   },
//   ratingText: {
//     fontSize: 13,
//     color: "#666",
//   },
//   bottomNav: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: "#5B7FDB",
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingBottom: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 10,
//   },
//   navItem: {
//     alignItems: "center",
//   },
//   navIcon: {
//     fontSize: 24,
//     marginBottom: 4,
//   },
//   navLabel: {
//     fontSize: 11,
//     color: "white",
//     fontWeight: "500",
//   },
// });

// export default DoctorAppointment;



// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F5F7",
//   },
//   header: {
//     backgroundColor: "#5B7FDB",
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 30,
//     borderBottomLeftRadius: 25,
//     borderBottomRightRadius: 25,
//   },
//   profileSection: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   profileImage: {
//     width: 55,
//     height: 55,
//     borderRadius: 30,
//     backgroundColor: "#E8E8E8",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//   },
//   profileEmoji: {
//     fontSize: 28,
//   },
//   welcomeText: {
//     fontSize: 20,
//     color: "white",
//     fontWeight: "600",
//   },
//   nameText: {
//     fontSize: 16,
//     color: "white",
//     marginTop: 2,
//   },


//   searchContainer: {
//     backgroundColor: "white",
//     borderRadius: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 15,
//     paddingVertical: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },


//   searchInput: {
//     flex: 1,
//     fontSize: 15,
//     color: "#333" ,
//   },


//   searchIcon: {
//     fontSize: 20,
//     color: "#5B7FDB",
//   },
//   section: {
//     paddingHorizontal: 20,
//     marginTop: 25,
//   },


//   sectionHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 15,
//   },


//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#1A1A1A",
//   },


//   showAll: {
//     fontSize: 15,
//     color: "#666",
//   },


//   categoriesGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },


//   categoryCard: {
//     width: "30%",
//     backgroundColor: "white",
//     borderRadius: 18,
//     padding: 16,
//     alignItems: "center",
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 3,
//     elevation: 2,
//   },


//   categoryIcon: {
//     fontSize: 36,
//     marginBottom: 8,
//     opacity: 0.7,
//   },


//   categoryName: {
//     fontSize: 11,
//     textAlign: "center",
//     color: "#666",
//     lineHeight: 14,
//   },


//   doctorCard: {
//     backgroundColor: "white",
//     borderRadius: 18,
//     padding: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 3,
//   },


//   doctorImage: {
//     width: 65,
//     height: 65,
//     borderRadius: 33,
//     backgroundColor: "#E8E8E8",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 15,
//   },


//   doctorEmoji: {
//     fontSize: 32,
//   },


//   doctorInfo: {
//     flex: 1,
//   },


//   doctorName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#1A1A1A",
//     marginBottom: 4,
//   },


//   doctorSpeciality: {
//     fontSize: 13,
//     color: "#666",
//     marginBottom: 6,
//   },


//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },


//   starIcon: {
//     fontSize: 14,
//     marginRight: 4,
//   },


//   ratingText: {
//     fontSize: 13,
//     color: "#666",
//   },


//   bottomNav: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: "#5B7FDB",
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingBottom: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 10,
//   },



//   navItem: {
//     alignItems: "center",
//   },


//   navIcon: {
//     fontSize: 24,
//     marginBottom: 4,
//   },


//   navLabel: {
//     fontSize: 11,
//     color: "white",
//     fontWeight: "500",
//   },
// });