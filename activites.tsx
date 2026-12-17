
import { View, Text, FlatList, StyleSheet } from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import { activites, placesRestantes } from '../../data/activites';

import CarteActivite from '../../components/CarteActivite';

export default function Activites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  let liste = [...activites];
  if (categorie) {
    liste = liste.filter(
      (item) => item.categorie === categorie.toLowerCase()
    );
  }
  if (disponibles === '1') {
    liste = liste.filter(
      (item) => placesRestantes(item) > 0
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>
        Liste des activites
      </Text>

      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite item={item} />
        )}
        ListEmptyComponent={
          <Text style={styles.message}>
            Aucune activite trouvee.
          </Text>
        }
      />
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F2F6FC',
  },
  titre: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#123C70',
    textAlign: 'center',
    marginVertical: 20,
  },
  message: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#555',
  },
});
