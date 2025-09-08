import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { BounceIn, FadeIn } from 'react-native-reanimated';

const projets = [
  {
    titre: 'Plateforme de recrutement avec QCM surveillé (proctoring IA)',
    desc: "Un site qui permet à des recruteurs de publier des offres avec QCM. Les candidats passent le test sous surveillance automatisée ; en cas d’anomalies (regard ailleurs, plusieurs visages, conversation, perte de focus, ouverture d’outils développeur), le test est suspendu ou fermé. Résultats = note + score de crédibilité."
  },
  {
    titre: 'Plateforme de transferts d\'argent',
    desc: "Reproduire et moderniser l’ancienne plateforme BitIt, qui permettait d’envoyer des cryptomonnaies en Afrique et de les retirer en espèces locales (FCFA, XOF, etc.). L’objectif est de combiner rapidité des cryptos et accessibilité des retraits en cash."
  },
  {
    titre: 'Site VOD NetFlix Clone',
    desc: "Reproduire la Plateforme VOD NetFlix dans l'objectif d'avoir le code source d'un site VOD qui pourra être adapter pour des projets futurs."
  },
  {
    titre: 'Site de E-Commerce',
    desc: "Créer un site E-commerce qui permettra à garder l'anonymat sur les clients et des produits livrés. Le site ne doit collecter des informations personnelles qui peuvent très facilement créer le lien entre le produit acheté et le client."
  },
  {
    titre: 'The Chat ROOM',
    desc: "Développer une plateforme de tchatche conviviale et organisée, permettant aux utilisateurs de se connecter avec d'autres personnes partageant des intentions similaires. Salles thématiques (amitié, rencontre, connaissance, mariage, etc.) pour une mise en relation ciblée et authentique."
  },
  {
    titre: 'Application Web de Gestion Financière',
    desc: "Développer une application web de gestion financière qui permettra aux utilisateurs de suivre leurs revenus et leurs dépenses de manière simple et efficace. L’application offrira une interface intuitive pour enregistrer et analyser les transactions financières."
  },
  {
    titre: 'Plateforme d’archivage intelligente',
    desc: "Mise en place d'une plateforme d'archivage avec IA. L'utilisateur prend en photo un document, le système extrait le texte et archive selon le type de document."
  },
  {
    titre: 'Réseau social vocal',
    desc: "Développer un réseau social où les utilisateurs partageront des notes vocales d'une minute maximum. Les utilisateurs pourront s'exprimer et échanger via des messages vocaux."
  },
];

export default function ProjetsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.Text entering={BounceIn.duration(1000)} style={styles.title}>
        Projets réalisés par la Promotion 6
      </Animated.Text>
      <Animated.Text entering={FadeIn.delay(200).duration(1000)} style={styles.total}>
        Total projets : {projets.length}
      </Animated.Text>
      <Animated.Text entering={FadeIn.delay(400).duration(1000)} style={styles.intro}>
        Voici quelques-uns des projets innovants réalisés ou proposés par la promotion, couvrant des domaines variés du web, de la finance, de l’IA et du social.
      </Animated.Text>
      {projets.map((projet, idx) => (
        <Animated.View
          key={projet.titre}
          entering={FadeIn.delay(600 + idx * 120).duration(800)}
          style={styles.projectCard}
        >
          <Text style={styles.projectTitle}>{projet.titre}</Text>
          <Text style={styles.projectDesc}>{projet.desc}</Text>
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
    marginBottom: 10,
    fontWeight: '600',
  },
  intro: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 18,
    maxWidth: 400,
  },
  projectCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
    width: 340,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
    elevation: 4,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 4,
    textAlign: 'center',
  },
  projectDesc: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
  },
});
