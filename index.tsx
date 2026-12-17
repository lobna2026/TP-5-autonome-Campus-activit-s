
import { View, Text, StyleSheet, Pressable,ScrollView,} from 'react-native';
import { useRouter } from 'expo-router';
import {activites,placesRestantes,estComplete,} from '../../data/activites';
export default function Accueil() {
  const router = useRouter();
  const nombreActivites = activites.length;
  const nombreCompletes = activites.filter(
    (item) => estComplete(item)
  ).length;
  const totalPlaces = activites.reduce(
    (somme, item) => somme + placesRestantes(item),
    0
  );
  const disponibles = activites.filter(
    (item) => !estComplete(item)
  ).length;
  return (
    <ScrollView style={styles.page}>
      <Text style={styles.titre}>CampusActivites</Text>
      <Text style={styles.sousTitre}>
        Programme du campus
      </Text>
      <View style={styles.stats}>
        <Text style={styles.stat}>
          {nombreActivites} activites
        </Text>

        <Text style={styles.stat}>
          {nombreCompletes} complete(s)
        </Text>

        <Text style={styles.stat}>
          {disponibles} avec des places
        </Text>

        <Text style={styles.stat}>
          {totalPlaces} places restantes
        </Text>
      </View>

      <Pressable
        style={styles.bouton}
        onPress={() => router.push('/activites')}
      >
        <Text style={styles.boutonTexte}>
          Toutes les activites
        </Text>
      </Pressable>

      <Pressable
        style={styles.bouton}
        onPress={() =>
          router.push({
            pathname: '/activites',
            params: {
              categorie: 'atelier',
              disponibles: '1',
            },
          })
        }
      >
        <Text style={styles.boutonTexte}>
          Ateliers disponibles
        </Text>
      </Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F2F6FC',padding: 20,},
  titre: { fontSize: 27, fontWeight: 'bold', color: '#123C70', textAlign: 'center', marginTop: 25,},
  sousTitre: { fontSize: 18, textAlign: 'center', marginTop: 12, marginBottom: 25, },
  stats: { backgroundColor: 'white', padding: 20, borderRadius: 12, gap: 12,},
  stat: { fontSize: 17, color: '#123C70', fontWeight: '600',},
  bouton: { backgroundColor: '#123C70', padding: 16, borderRadius: 10, marginTop: 18, alignItems: 'center', },
  boutonTexte: {color: 'white',fontSize: 16,fontWeight: 'bold',},
});
