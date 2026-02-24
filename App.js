import { useState } from 'react';
import { StyleSheet, View, TextInput } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState(''); 
  const [passedData, setPassedData] = useState({ name: 'Anonymous', age: 0 });

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);

  const handlePassValue = () => {
    setPassedData({
      name: name || 'Anonymous',
      age: count,
    });
  };

  return (
    <View style={styles.container}>
      <Profile name={passedData.name} age={passedData.age} />

      <Counter 
        value={count} 
        handleDecrement={handleDecrement} 
        handleIncrement={handleIncrement}
        onPassValue={handlePassValue} 
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan Nama"
        onChangeText={(text) => setName(text)}
        value={name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  input: {
    height: 40,
    width: 200,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: '#ccc',
  },
});