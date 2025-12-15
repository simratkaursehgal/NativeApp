import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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
  backButton: {
    // Add styles if needed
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