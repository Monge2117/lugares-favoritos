import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { usePlaceStore } from '../store/placeStore';
type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{"Desarrollado por Kenneth Monge"}</Text>

      <Text style={styles.text}>Aplicacion gratis. Pura vida</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    marginBottom: 10,
  },

});