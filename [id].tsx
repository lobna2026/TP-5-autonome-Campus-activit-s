
import {View,Text,StyleSheet,Pressable,ScrollView,} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { activites, placesRestantes, estComplete,} from '../../data/activites';
export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const activite = activites.find(
    (item) => item.id === id
  );
  const retour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  };
  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>
          Activite introuvable
        </Text>

        <Pressable style={styles.bouton} onPress={retour}>
          <Text style={styles.boutonTexte}>Retour</Text>
        </Pressable>
      </View>
    );
  }
  const restantes = placesRestantes(activite);
  return (
    <ScrollView style={styles.page}>
      <Text style={styles.titre}>
        {activite.titre}
      </Text>

      <Text style={styles.info}>
        Categorie : {activite.categorie}
      </Text>

      <Text style={styles.info}>
        Lieu : {activite.lieu}
      </Text>

      <Text style={styles.info}>
        Description : {activite.description}
      </Text>

      <Text style={styles.info}>
        Capacite : {activite.capacite}
      </Text>

      <Text style={styles.info}>
        Inscrits : {activite.inscrits}
      </Text>

      <Text style={styles.info}>
        Places restantes : {restantes}
      </Text>

      <Text style={styles.statut}>
        Statut : {estComplete(activite) ? 'Complet' : 'Disponible'}
      </Text>

      <Pressable style={styles.bouton} onPress={retour}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F2F6FC',
    padding: 20,
  },
  titre: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#123C70',
    marginVertical: 25,
    textAlign: 'center',
  },
  info: {
    fontSize: 17,
    marginBottom: 18,
    color: '#333',
  },
  statut: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#087E8B',
    marginVertical: 15,
  },
  bouton: {
    backgroundColor: '#123C70',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  boutonTexte: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
