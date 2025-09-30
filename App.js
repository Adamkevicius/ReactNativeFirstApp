import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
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
            <MyButton name="Button1" onPress = {
              () => changeBoxColor(1, "yellow")
            } />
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
            <MyBox name="Box4" color={boxColors.box4}/>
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
  }
});