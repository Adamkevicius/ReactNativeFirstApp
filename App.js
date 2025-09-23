import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import MyButton from './components/MyButton';
import MyBox from './components/MyBox';

export default function App() {
const currentBoxColor = 'white';

const [boxColors, setBoxColors] = useState({
  box1: currentBoxColor,
  box2: currentBoxColor, 
  box3: currentBoxColor, 
  box4: currentBoxColor 
});

const changeBoxColor = (boxNumber, newColor) => {
    setBoxColors(prevColors => {
      const currentColor = prevColors[`box${boxNumber}`];
      const nextColor = currentColor === newColor ? currentBoxColor : newColor;

      return {
        ...prevColors,
        [`box${boxNumber}`]: nextColor
      };
    });
}

  return (
        <View style={styles.parentView}>
          <View style={styles.leftView}>
            <TouchableOpacity style={styles.button} onPress={
              () => changeBoxColor(1, "yellow")
            }>
              <Text style={styles.buttonText}>Button1</Text>
            </TouchableOpacity>
            <MyButton name="Button2" onPress = {
              () => changeBoxColor(2, "green")
            } />
            <MyButton name="Button3" onPress = {
              () => changeBoxColor(3, "red")
            } />
            <MyButton name="Button4" onPress = {
              () => changeBoxColor(4, "red")
            } />
          </View>
          <View style={styles.rightView}>
            <MyBox name="Box1" color={boxColors.box1}/>
            <MyBox name="Box2" color={boxColors.box2}/>
            <MyBox name="Box3" color={boxColors.box3}/>
            <View style={[styles.box, {backgroundColor: boxColors.box4}]}>
              <Text style={styles.boxText}>Box4</Text>
            </View>
          </View>
        </View>
  );
}

const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    flexDirection: 'row',
  },
  leftView: {
    flex: 1,
    backgroundColor: '#858383ff',
    justifyContent: "center",
  },
  rightView: {
    flex: 1,
    backgroundColor: '#895129',
    justifyContent: "center"
  },
  button: {
    height: 50,
    backgroundColor: '#858383ff',
    borderWidth: 3,
    borderColor: '#9ACD32',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 25,
    marginBottom: 45,
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  box: {
    height: 100,
    marginHorizontal: 25,
    justifyContent: 'center',
    alignItems: 'center'
  },
  boxText: {
      fontWeight: 'bold',
      fontSize: 24
    }
});