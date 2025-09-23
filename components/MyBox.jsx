import { StyleSheet, Text, View } from 'react-native'

const MyBox = ({name, color}) => {
  return (
    <View style={[styles.box, { backgroundColor: color }]}>
      <Text style={styles.boxText}>{name}</Text>
    </View>
  )
}

export default MyBox

const styles = StyleSheet.create({
    box: {
        height: 100,
        marginVertical: 50,
        marginHorizontal: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    boxText: {
      fontWeight: 'bold',
      fontSize: 24
    }
})