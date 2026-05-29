import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';

import { useState } from 'react';
import { usePlaceStore } from '../store/placeStore';
import { getCurrentLocation } from '../services/locationService';
import { Place } from '../types/place';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';


type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [name, setName] = useState('');

  const { places, addPlace, removePlace } = usePlaceStore();

  const confirmDelete = (id: string, name: string) => {
    Alert.alert(
      'Confirmar eliminación',
      `¿Deseas eliminar el lugar "${name}"?`,
      [
        { text: 'No', style: 'cancel' },
        { text: 'Sí', onPress: () => removePlace(id) },
      ],
      { cancelable: true }
    );
  };

  const savePlace = async () => {
    try {
         
        if (!name.trim()) {
         alert('El nombre del lugar es obligatorio');
        return;
       }
      const location = await getCurrentLocation();

      const newPlace: Place = {
        id: Date.now().toString(),
        name,
        latitude: location.latitude,
        longitude: location.longitude,
        createdAt: new Date().toLocaleString(),
      };

      addPlace(newPlace);

      setName('');
    } catch (error) {
      console.log(error);
    }
  };

   const openGoogleMaps = (Latitude:number, Longitude:number) => {
      const url = `https://www.google.com/maps/search/?api=1&query=${Latitude},${Longitude}`;
  
      Linking.openURL(url);
    };  

     const openWaze = async (Latitude:number, Longitude:number) => {
    const webUrl = `https://waze.com/ul?ll=${Latitude},${Longitude}&navigate=yes`;

    const wazeUrl = `waze://?ll=${Latitude},${Longitude}&navigate=yes`;

    
    const supported = await Linking.canOpenURL(wazeUrl);

    if (supported) {
      await Linking.openURL(wazeUrl);
    } else {
      await Linking.openURL(webUrl);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Lugares Favoritos</Text>
        <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Detail')}>
          <Text style={styles.buttonText}>información</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Nombre del lugar"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity style={styles.button} onPress={savePlace}>
        <Text style={styles.buttonText}>Guardar Lugar</Text>
      </TouchableOpacity>

      <FlatList
        data={places}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.placeName}>{item.name}</Text>

            <Text>{item.createdAt}</Text>

            <View style={styles.row}>
             
              <TouchableOpacity
                style={styles.detailButton}
                onPress={() =>
                 openGoogleMaps(item.latitude, item.longitude)    
                }
              >
                <Text style={styles.buttonText}>Abrir Mapa</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.detailButton}
                onPress={() => openWaze(item.latitude, item.longitude) }
              >
                <Text style={styles.buttonText}>Abrir Waze</Text>
              </TouchableOpacity>

               <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => confirmDelete(item.id, item.name)}
              >
                <Text style={styles.buttonText}>Eliminar</Text>
              </TouchableOpacity>           
              
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },

  headerButton: {
    backgroundColor: '#98b9dc',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#d8d4d4',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  placeName: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 10,
  },

  detailButton: {
    flex: 1,
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 10,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 10,
  },
});