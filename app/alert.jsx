import { StyleSheet, Text, View, useState, TouchableOpacity, Alert, } from 'react-native'
import React from 'react'

const alert = () => {

// const [pressed, setPressed] = useState(false)

const customAlert = () => {
    Alert.alert(
        'სათაური',
        "რამერუმე რამერუმე",
        [
            {text: 'გაუქმება', style:'cancel', onPress: ()=> console.log('გაუქმდა გაუქმდა')},
            {text: 'თანხმობა', onPress: ()=> console.log('ვეთანხმები')},
            {text: 'წაშლა', style:'destructive', onPress: ()=> console.log('წაიშალა')},
        ]
    )
}    


  return (
    <View style={styles.center}>
      <TouchableOpacity onPress={customAlert} style={styles.alertstyle}>
        <Text style={{justifyContent:"center", alignitems:"center"}}>alert</Text>
      </TouchableOpacity>
    </View>
  )
}

export default alert

const styles = StyleSheet.create({
    center: {
        justifyContent:"center",
        alignItems:"center",
        flex:1,
    },
    alertstyle: {
        width:"10%",
        height:"3%",
        backgroundColor:"grey",
    },
})