import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../styles/styles';

export default function LoginScreen({ navigation }: any) {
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