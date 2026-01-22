import { SafeAreaView } from 'react-native';
import PatientList from './components/PatientList';

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <PatientList />
    </SafeAreaView>
  );
}
