import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ProfileProps {
  name: string;
  age: number;
}

const Profile = ({ name, age }: ProfileProps) => {
  return (
    <View style={styles.profileContainer}>
      <Text style={styles.text}>Halo nama ku, {name}!</Text>
      <Text style={styles.text}>Umur ku, {age} tahun</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    marginBottom: 10,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
});

export default Profile;