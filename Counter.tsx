import { View, Text, Button, StyleSheet } from 'react-native';

const Counter = ({ value, handleIncrement, handleDecrement, onPassValue }) => {
  return (
    <View style={styles.counterBox}>
      <Text style={styles.countText}>{value}</Text>
      
      <View style={styles.buttonContainer}>
        <Button title="INCREMENT" onPress={handleIncrement} />
        <Button title="DECREMENT" onPress={handleDecrement} />
        <Button title="PASS VALUE" onPress={onPassValue} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  counterBox: {
    alignItems: 'center',
    marginVertical: 20,
  },
  countText: {
    fontSize: 24,
    marginBottom: 10,
  },
  buttonContainer: {
    width: 150,
    gap: 5,
  },
});

export default Counter;