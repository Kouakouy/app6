import { IconSymbol } from '@/components/ui/IconSymbol';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { BounceIn, FadeIn } from 'react-native-reanimated';

const technos = [
  {
    nom: 'PHP & MySQL',
    icon: 'chevron.left.slash.chevron.right', // code icon
    color: '#4F5D95',
    desc: 'Développement back-end, gestion de bases de données relationnelles, création d’APIs.'
  },
  {
    nom: 'Node.js',
    icon: 'leaf.fill', // leaf for Node.js
    color: '#3C873A',
    desc: 'Serveur JavaScript, APIs REST, temps réel, outils modernes.'
  },
  {
    nom: 'React.js',
    icon: 'atom', // atom for React
    color: '#61DAFB',
    desc: 'Front-end moderne, composants réactifs, SPA, hooks.'
  },
  {
    nom: 'Python - Flask',
    icon: 'tortoise.fill', // tortoise for Python
    color: '#3776AB',
    desc: 'Développement web rapide, APIs, scripts, automatisation.'
  },
  {
    nom: 'WordPress',
    icon: 'doc.richtext', // document for WordPress
    color: '#21759B',
    desc: 'CMS, création de sites dynamiques, gestion de contenu.'
  },
  {
    nom: 'Java Oracle',
    icon: 'cup.and.saucer.fill', // cup for Java
    color: '#E76F00',
    desc: 'Programmation orientée objet, applications robustes, bases Oracle.'
  },
  {
    nom: 'React Native',
    icon: 'iphone.gen3', // phone for mobile
    color: '#61DAFB',
    desc: 'Applications mobiles natives multi-plateformes.'
  },
  {
    nom: 'Flutter',
    icon: 'circle.hexagongrid.fill', // hexagon for Flutter
    color: '#02569B',
    desc: 'Développement mobile cross-platform, UI rapide et animée.'
  },
];

export default function FormationScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.Text entering={BounceIn.duration(1000)} style={styles.title}>
        Les langages & technologies de la Promo 6
      </Animated.Text>
      <Animated.Text entering={FadeIn.delay(200).duration(1000)} style={styles.intro}>
        Voici toutes les technologies que nous avons apprises et pratiquées durant la formation Simplon Côte d'Ivoire.
      </Animated.Text>
      {technos.map((tech, idx) => (
        <Animated.View
          key={tech.nom}
          entering={FadeIn.delay(400 + idx * 200).duration(900)}
          style={[styles.techCard, { borderLeftColor: tech.color }]}
        >
          <View style={styles.iconWrap}>
            <IconSymbol name={tech.icon} size={36} color={tech.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.techName, { color: tech.color }]}>{tech.nom}</Text>
            <Text style={styles.techDesc}>{tech.desc}</Text>
          </View>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0e7490',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 1,
  },
  intro: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 18,
    maxWidth: 400,
  },
  techCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    width: 340,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
    elevation: 4,
    borderLeftWidth: 6,
  },
  iconWrap: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  techName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  techDesc: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'left',
  },
});
