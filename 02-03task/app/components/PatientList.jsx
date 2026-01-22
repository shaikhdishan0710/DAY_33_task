import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useState } from 'react';
import { Swipeable, RectButton } from 'react-native-gesture-handler';

export default function PatientList() {
  const initialPatients = [
    { id: '1', name: 'Amit Sharma', age: 32, disease: 'Fever' },
    { id: '2', name: 'Sneha Patil', age: 28, disease: 'Diabetes' },
    { id: '3', name: 'Rahul Verma', age: 45, disease: 'BP' },
    { id: '4', name: 'Priya Singh', age: 35, disease: 'Migraine' },
    { id: '5', name: 'Rohit Mehta', age: 50, disease: 'Heart' },
  ];

  const [patients, setPatients] = useState(initialPatients);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  //  Pull-to-refresh
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setPatients(initialPatients);
      setRefreshing(false);
    }, 1500);
  };

  // Infinite scroll
  const loadMore = () => {
    if (loadingMore) return;

    setLoadingMore(true);
    setTimeout(() => {
      const morePatients = [
        { id: Date.now().toString(), name: 'New Patient', age: 40, disease: 'Cold' },
        { id: (Date.now() + 1).toString(), name: 'Another Patient', age: 29, disease: 'Fever' },
      ];
      setPatients(prev => [...prev, ...morePatients]);
      setLoadingMore(false);
    }, 1500);
  };

  // Swipeable buttons
  const renderRightActions = (item) => (
    <View style={{ flexDirection: 'row' }}>
      <RectButton
        style={[styles.swipeButton, { backgroundColor: 'red' }]}
        onPress={() => Alert.alert('Delete', `Delete ${item.name}?`)}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </RectButton>
      <RectButton
        style={[styles.swipeButton, { backgroundColor: 'blue' }]}
        onPress={() => Alert.alert('Edit', `Edit ${item.name}?`)}
      >
        <Text style={styles.buttonText}>Edit</Text>
      </RectButton>
    </View>
  );

  const renderItem = ({ item }) => (
    <Swipeable renderRightActions={() => renderRightActions(item)}>
      <View style={styles.card}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>Age: {item.age}</Text>
        <Text>Disease: {item.disease}</Text>
      </View>
    </Swipeable>
  );

  return (
    <FlatList
      data={patients}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReached={loadMore}
      onEndReachedThreshold={0.3}
      ListFooterComponent={loadingMore ? <ActivityIndicator style={{ margin: 15 }} /> : null}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    margin: 10,
    backgroundColor: '#eaeaea',
    borderRadius: 8
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  swipeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    marginVertical: 10,
    borderRadius: 8
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
