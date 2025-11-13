import { Platform, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const info = () => {
  return (
    <View style={styles.center}>
      <Text>OS: {Platform.OS} / Version: {Platform.Version}</Text>
    </View>
  )
}

export default info

const styles = StyleSheet.create({
    center: {
        justifyContent:"center",
        alignItems:"center",
        flex:1,
    },
})