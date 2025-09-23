import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const MyButton = ({name, onPress}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{name}</Text>
    </TouchableOpacity>
  )
}

export default MyButton

const styles = StyleSheet.create({
    button: {
    height: 50,
    backgroundColor: '#858383ff',
    borderWidth: 3,
    borderColor: '#9ACD32',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 25,
    marginVertical: 25
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
  },
})