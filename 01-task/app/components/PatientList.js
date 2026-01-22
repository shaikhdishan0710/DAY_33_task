import { View, Text, FlatList, StyleSheet } from 'react-native';

const PatientList = () => {
  const patients = [
    { id: "1", name: "Amit Sharma", age: 32, gender: "Male", disease: "Fever" },
    { id: "2", name: "Sneha Patil", age: 28, gender: "Female", disease: "Diabetes" },
    { id: "3", name: "Rahul Verma", age: 45, gender: "Male", disease: "BP" },
    { id: "4", name: "Priya Singh", age: 35, gender: "Female", disease: "Migraine" },
    { id: "5", name: "Rohit Mehta", age: 50, gender: "Male", disease: "Heart" },
  ];

  return (
    <FlatList
      data={patients}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>Age: {item.age}</Text>
          <Text>Gender: {item.gender}</Text>
          <Text>Disease: {item.disease}</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 15,
    margin: 10,
    backgroundColor: '#eee',
    borderRadius: 8
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});

export default PatientList;
