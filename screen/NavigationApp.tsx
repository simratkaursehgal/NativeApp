import React from "react"; 
import {View, Text, StyleSheet} from "react-native"; 

const NavigationApp = () => {

    return(


        <View style = {styles.container}> 
            <Text style = {styles.textStyle}> Navigation App Screen </Text>
        </View>
        
        );

}


const styles = StyleSheet.create({
    container: {
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center"
    },

    textStyle: {
        fontSize: 20, 
        fontWeight: "bold"
    }


})

export default NavigationApp;