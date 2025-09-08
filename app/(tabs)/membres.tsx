import { ScrollView, StyleSheet, Text } from 'react-native';
import Animated, { BounceIn, FadeIn } from 'react-native-reanimated';

const membres = [
  { nom: 'Abouo Georgia', sexe: 'Femme' },
  { nom: 'AHOUTOU Paul Benjamin', sexe: 'Homme' },
  { nom: 'AMANI CHRIST JUNIOR KOUADIO', sexe: 'Homme' },
  { nom: 'Amani nahomy arsenela', sexe: 'Femme' },
  { nom: 'Bamba Ibrahim', sexe: 'Homme' },
  { nom: 'BOHOUSSOU WILFRIED DANIEL KOUASSI', sexe: 'Homme' },
  { nom: 'BROU GOLDEGELILA MARC EMMANUEL', sexe: 'Homme' },
  { nom: 'GAMATHO Joel Dzidula koffi', sexe: 'Homme' },
  { nom: 'GEOFFROYD YELOGNISSE VITANGNI', sexe: 'Homme' },
  { nom: 'GOUHEAN CEDRIC SEMINDEY YANNICK', sexe: 'Homme' },
  { nom: 'GUETY LIS DERINE', sexe: 'Homme' },
  { nom: 'KABORE Ives Laurent', sexe: 'Homme' },
  { nom: 'KEKE AXELLE RAMEAUX', sexe: 'Femme' },
  { nom: 'KOFFI KOFFI ARMAND', sexe: 'Homme' },
  { nom: 'KOFFI KOUAKOU ROMARIC ANICET', sexe: 'Homme' },
  { nom: 'kone el abass abdoul anziz', sexe: 'Homme' },
  { nom: 'KONE ISSA', sexe: 'Homme' },
  { nom: 'KOUADIO GUY-MOSLEY KOUAME', sexe: 'Homme' },
  { nom: 'KOUAKOU ESPERANCE YANNICK', sexe: 'Homme' },
  { nom: 'KOUAKOU KRA MODESTE', sexe: 'Homme' },
  { nom: 'KOUAKOU YAO CEDRIC ROLAND', sexe: 'Homme' },
  { nom: 'KOUAKOU YAO DONALD WILFRIED', sexe: 'Homme' },
  { nom: 'Kouamé Aya Anabelle Josée', sexe: 'Femme' },
  { nom: 'KOUTOU Djébré Biligohi Gnoahidé', sexe: 'Homme' },
  { nom: 'KUYO DJELO JEAN ELISEE', sexe: 'Homme' },
  { nom: 'MOTOMBI ASSOGHO Maïva Jasmine Eletra', sexe: 'Femme' },
  { nom: "N'Guessan Franck", sexe: 'Homme' },
  { nom: 'N’GUESSAN Kouamé Guy-Rodrigue', sexe: 'Homme' },
  { nom: 'Ogodon Bernard Renaud', sexe: 'Homme' },
  { nom: 'Ouattara Yéo Kassahm Lydie', sexe: 'Femme' },
  { nom: 'Sarah KOUAME', sexe: 'Femme' },
  { nom: 'sow aboubacar', sexe: 'Homme' },
  { nom: 'TONDE Rebecca', sexe: 'Femme' },
  { nom: 'Traore Nafissa', sexe: 'Femme' },
  { nom: 'YAO YAO PASCAL', sexe: 'Homme' },
  { nom: 'YOUKOU Dodo Laurette', sexe: 'Femme' },
];

export default function MembresScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.Text entering={BounceIn.duration(1000)} style={styles.title}>
        Membres de la Promotion 6
      </Animated.Text>
      <Animated.Text entering={FadeIn.delay(200).duration(1000)} style={styles.total}>
        Total membres : {membres.length}
      </Animated.Text>
      {membres.map((membre, idx) => (
        <Animated.View
          key={membre.nom}
          entering={FadeIn.delay(400 + idx * 60).duration(700)}
          style={styles.memberCard}
        >
          <Text style={styles.memberName}>{membre.nom}</Text>
          <Text style={styles.memberSexe}>{membre.sexe}</Text>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0e7490',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 1,
  },
  total: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 18,
    fontWeight: '600',
  },
  memberCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    width: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
    elevation: 4,
  },
  memberName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 2,
    textAlign: 'center',
  },
  memberSexe: {
    fontSize: 15,
    color: '#0e7490',
    fontWeight: '600',
    textAlign: 'center',
  },
});
