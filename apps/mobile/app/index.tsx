import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const MODULES = [
  { href: '/daily', title: '每日同行', en: 'Daily Walk' },
  { href: '/worship', title: '敬拜时刻', en: 'Worship Moments' },
  { href: '/nations', title: '万国祷告', en: 'Pray for Nations' },
  { href: '/companions', title: '同行人', en: 'Companions' },
  { href: '/vog', title: '福声 VOG', en: 'Voice of Grace' },
] as const;

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.kicker}>WAW 敬声</Text>
      <Text style={styles.title}>你的 AI 敬拜伴侣</Text>
      <Text style={styles.subtitle}>每天 15 分钟，与神同行。</Text>

      <View style={styles.grid}>
        {MODULES.map((m) => (
          <Link key={m.href} href={m.href} style={styles.card}>
            <Text style={styles.cardEn}>{m.en}</Text>
            <Text style={styles.cardTitle}>{m.title}</Text>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 64 },
  kicker: { color: '#3a57c4', letterSpacing: 4, fontSize: 12, marginBottom: 8 },
  title: { fontSize: 36, fontWeight: '700', color: '#1a2552' },
  subtitle: { marginTop: 8, fontSize: 16, color: '#666' },
  grid: { marginTop: 32, gap: 12 },
  card: {
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 16,
    padding: 20,
    backgroundColor: 'white',
  },
  cardEn: { fontSize: 11, color: '#888', letterSpacing: 2 },
  cardTitle: { marginTop: 4, fontSize: 22, color: '#1a2552' },
});
