import { ExternalLink } from '@/components/ExternalLink';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { Image } from 'expo-image';
import { StyleSheet, Text } from 'react-native';
import Animated, { BounceIn, FadeIn } from 'react-native-reanimated';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/Simlon.png')}
          style={styles.reactLogo}
        />
      }
    >
      <Animated.View entering={FadeIn.duration(800)} style={styles.header}>
        <HelloWave />
        <Animated.Text entering={BounceIn.duration(1200)} style={styles.title}>
          Promotion 6 - Développeur Web
        </Animated.Text>
        <Text style={styles.subtitle}>Simplon Côte d'Ivoire</Text>
      </Animated.View>
      <Animated.View entering={FadeIn.delay(400).duration(1000)} style={styles.card}>
        <Text style={styles.description}>
          Bienvenue sur l'application officielle de la Promotion 6 Développeur Web de Simplon Côte d'Ivoire !
        </Text>
      </Animated.View>
      <Animated.View entering={FadeIn.delay(800).duration(1000)} style={styles.section}>
        <Text style={styles.sectionTitle}>À propos de la promo</Text>
        <Text style={styles.sectionText}>
          La Promotion 6 regroupe des apprenants passionnés par le développement web, formés aux dernières technologies front-end et back-end, prêts à relever les défis du numérique en Côte d'Ivoire.
        </Text>
      </Animated.View>
      <Animated.View entering={FadeIn.delay(1200).duration(1000)} style={styles.section}>
        <Text style={styles.sectionTitle}>Ce que vous trouverez ici</Text>
        <Text style={styles.sectionText}>
          - Présentation de chaque membre
          {'\n'}- Projets réalisés en équipe ou individuellement
          {'\n'}- Informations de contact et liens utiles
        </Text>
      </Animated.View>
      <Animated.View entering={FadeIn.delay(1600).duration(1000)} style={styles.section}>
        <Text style={styles.sectionTitle}>En savoir plus</Text>
        <ExternalLink href="https://simplon.ci/">
          <Text style={styles.link}>Visitez le site officiel de Simplon Côte d'Ivoire</Text>
        </ExternalLink>
      </Animated.View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 12,
  },
  reactLogo: {
    height: 200,
    width: 400,
    bottom: 0,
    left: 0,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#b91c1c',
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 6,
    maxWidth: 400,
    alignSelf: 'center',
    marginBottom: 18,
  },
  description: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#f1f5f9',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    maxWidth: 420,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e7490',
    marginBottom: 6,
    textAlign: 'center',
  },
  sectionText: {
    fontSize: 15,
    color: '#334155',
    textAlign: 'center',
    lineHeight: 22,
  },
  link: {
    color: '#2563eb',
    textDecorationLine: 'underline',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
});
