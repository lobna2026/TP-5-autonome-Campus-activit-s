
import { View, Text, StyleSheet } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Informations</Text>

      <Text style={styles.texte}>
        Faculte des Sciences Appliquees
      </Text>

      <Text style={styles.texte}>
        Module : IAIL S5
      </Text>

      <Text style={styles.texte}>
        Projet : CampusActivites
      </Text>

      <Text style={styles.note}>
        Toutes les donnees sont locales.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F2F6FC', justifyContent: 'center',alignItems: 'center',padding: 20,
  },
  titre: { fontSize: 26, fontWeight: 'bold', color: '#123C70', marginBottom: 25,},
  texte: {
    fontSize: 17,
    marginBottom: 15,
    textAlign: 'center',
  },
  note: {
    marginTop: 20,
    color: '#087E8B',
    fontStyle: 'italic',
  },
});
