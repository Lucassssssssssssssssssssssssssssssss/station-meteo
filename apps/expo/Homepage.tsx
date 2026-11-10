import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const hourlyForecast = [
  ['Maint.', '18°'],
  ['11h', '19°'],
  ['13h', '20°'],
  ['15h', '19°'],
  ['17h', '16°'],
];

export default function Homepage() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.navigation}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>☼</Text></View>
            <Text style={styles.brand}>station<Text style={styles.accent}>.</Text>météo</Text>
          </View>
          <View style={styles.profile}><Text style={styles.profileText}>JD</Text></View>
        </View>

        <View style={styles.hero}>
          <View style={styles.sunGlow} />
          <View style={styles.sun}><Text style={styles.sunText}>☼</Text></View>
          <Text style={styles.eyebrow}>MARDI 10 NOVEMBRE 2026  ·  09:41</Text>
          <Text style={styles.title}>Un ciel calme{ '\n' }<Text style={styles.titleAccent}>pour commencer.</Text></Text>
          <Text style={styles.description}>La météo locale, lisible en un coup d’œil. Préparez votre journée avec confiance.</Text>
          <View style={styles.location}><Text style={styles.locationPin}>⌖</Text><Text style={styles.locationText}>Paris, France</Text><Text style={styles.chevron}>⌄</Text></View>
          <View style={styles.temperatureRow}><Text style={styles.temperature}>18<Text style={styles.degree}>°</Text></Text><View><Text style={styles.condition}>Ensoleillé</Text><Text style={styles.feelsLike}>Ressenti 17°</Text></View></View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}><View><Text style={styles.cardKicker}>AUJOURD’HUI</Text><Text style={styles.cardTitle}>Prévisions horaires</Text></View><Text style={styles.cardIcon}>◷</Text></View>
          <View style={styles.hourlyRow}>{hourlyForecast.map(([time, icon, temperature], index) => <View key={time} style={[styles.hour, index === 0 && styles.activeHour]}><Text style={styles.hourTime}>{time}</Text><Text style={styles.weatherIcon}>{icon}</Text><Text style={styles.hourTemperature}>{temperature}</Text></View>)}</View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}><View><Text style={styles.cardKicker}>CONDITIONS</Text><Text style={styles.cardTitle}>À savoir</Text></View><Text style={styles.cardIcon}>✦</Text></View>
          <View style={styles.detailRow}><Text style={styles.detailLabel}>Vent</Text><Text style={styles.detailValue}>12 km/h  <Text style={styles.detailAccent}>↗ NE</Text></Text></View>
          <View style={styles.detailRow}><Text style={styles.detailLabel}>Humidité</Text><Text style={styles.detailValue}>54%</Text></View>
          <View style={[styles.detailRow, styles.lastDetailRow]}><Text style={styles.detailLabel}>UV</Text><Text style={styles.detailValue}>Faible</Text></View>
        </View>
        <Text style={styles.footer}><Text style={styles.liveDot}>●</Text> Données actualisées il y a 2 min  ·  Station Météo</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9EF' },
  content: { paddingHorizontal: 18, paddingTop: 19, paddingBottom: 28 },
  navigation: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  brandRow: { alignItems: 'center', flexDirection: 'row', gap: 9 },
  brandMark: { alignItems: 'center', borderColor: '#D5A843', borderRadius: 16, borderWidth: 1, height: 31, justifyContent: 'center', width: 31 },
  brandMarkText: { color: '#D5A843', fontSize: 22 },
  brand: { color: '#14324A', fontFamily: 'Georgia', fontSize: 19, fontWeight: '700' },
  accent: { color: '#E2A72F' },
  profile: { alignItems: 'center', backgroundColor: '#E9C990', borderRadius: 20, height: 39, justifyContent: 'center', width: 39 },
  profileText: { color: '#14324A', fontSize: 11, fontWeight: '700' },
  hero: { minHeight: 434, overflow: 'hidden', paddingTop: 35, position: 'relative' },
  sunGlow: { backgroundColor: '#F6D88E', borderRadius: 130, height: 260, opacity: 0.3, position: 'absolute', right: -85, top: -40, width: 260 },
  sun: { alignItems: 'center', backgroundColor: '#F3C45F', borderColor: '#E8AD3D', borderRadius: 58, borderWidth: 1, height: 116, justifyContent: 'center', position: 'absolute', right: -1, top: 20, width: 116 },
  sunText: { color: '#FFF2BD', fontSize: 68 },
  eyebrow: { color: '#76909A', fontSize: 10, fontWeight: '700', letterSpacing: 1.4, marginBottom: 17 },
  title: { color: '#14324A', fontFamily: 'Georgia', fontSize: 51, letterSpacing: -2.4, lineHeight: 51 },
  titleAccent: { color: '#D49F37', fontStyle: 'italic' },
  description: { color: '#587387', fontSize: 14, lineHeight: 21, marginBottom: 20, marginTop: 20, maxWidth: 300 },
  location: { alignItems: 'center', alignSelf: 'flex-start', borderColor: 'rgba(20,50,74,0.2)', borderRadius: 24, borderWidth: 1, flexDirection: 'row', paddingHorizontal: 15, paddingVertical: 10 },
  locationPin: { color: '#D49F37', fontSize: 19, marginRight: 8 },
  locationText: { color: '#14324A', fontSize: 13, fontWeight: '700' },
  chevron: { color: '#14324A', fontSize: 16, marginLeft: 12 },
  temperatureRow: { alignItems: 'flex-end', bottom: 26, flexDirection: 'row', gap: 15, left: 0, position: 'absolute' },
  temperature: { color: '#14324A', fontFamily: 'Georgia', fontSize: 94, letterSpacing: -7, lineHeight: 94 },
  degree: { fontSize: 42, letterSpacing: 0, lineHeight: 60 },
  condition: { color: '#D49F37', fontSize: 16, fontWeight: '700', marginBottom: 4 },
  feelsLike: { color: '#587387', fontSize: 12 },
  card: { backgroundColor: 'rgba(255,255,255,0.57)', borderColor: 'rgba(20,50,74,0.13)', borderRadius: 14, borderWidth: 1, marginBottom: 12, padding: 20 },
  cardHeader: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  cardKicker: { color: '#D49F37', fontSize: 10, fontWeight: '700', letterSpacing: 1.4, marginBottom: 6 },
  cardTitle: { color: '#14324A', fontFamily: 'Georgia', fontSize: 20 },
  cardIcon: { color: '#D49F37', fontSize: 22 },
  hourlyRow: { flexDirection: 'row', gap: 2, justifyContent: 'space-between', marginTop: 21 },
  hour: { alignItems: 'center', borderRadius: 10, gap: 10, paddingHorizontal: 4, paddingVertical: 10 },
  activeHour: { backgroundColor: '#F5E5BB' },
  hourTime: { color: '#587387', fontSize: 10 },
  weatherIcon: { color: '#E0A634', fontFamily: 'Georgia', fontSize: 23 },
  hourTemperature: { color: '#14324A', fontSize: 14, fontWeight: '700' },
  detailRow: { borderBottomColor: 'rgba(20,50,74,0.13)', borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 },
  lastDetailRow: { borderBottomWidth: 0, paddingBottom: 0 },
  detailLabel: { color: '#587387', fontSize: 13 },
  detailValue: { color: '#14324A', fontSize: 13, fontWeight: '700' },
  detailAccent: { color: '#D49F37', fontSize: 10 },
  footer: { color: '#8C9DA1', fontSize: 10, lineHeight: 18, marginTop: 4 },
  liveDot: { color: '#74AE8A', fontSize: 10 },
});
