import React from "react"; 
import { useState } from "react";
import {View, Image, Text, TextInput, ScrollView, StyleSheet} from "react-native"; 

import { SafeAreaView } from "react-native-safe-area-context";

const profile = [

    {
        id: 101, 
        name: "Simrat Kaur", 
        Job: "Frontend-Engineer",
    }

]

const UserProfile = () => {

   return(

    <SafeAreaView style = {styles.container}>
        <ScrollView>
             <View style = {styles.header}> 
               <View style = {styles.profileSection}>
                 <View style = {styles.profileImage}> <Text>👤</Text> </View> 
             </View>
            </View>
       </ScrollView>
       </SafeAreaView>
   )

}

const styles = StyleSheet.create({

    container: {
        flex: 1, 
        backgroundColor: "#f5f5f7"
    }, 

    header: {
        alignItems:'center',
        backgroundColor: "rgb(18, 18, 18)", 
        padding: 20,
        marginTop: 20, 
        marginBottom: 20,

    }, 

    profileSection: {

        flexDirection: "row", 
        alignItems: "center",
        marginBottom:30,
        
    },

    profileImage: {

        backgroundColor: "#f1b9d7ff",
        height: 90, 
        width: 90,
        borderRadius: 35,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12


    },

    profileEmoji: {

        fontSize: 28,
    
    },

});

export default UserProfile;

