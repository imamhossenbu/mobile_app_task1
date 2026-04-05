import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Header = ({ date }: { date: string }) => (
  <View style={styles.header}>
    <TouchableOpacity style={styles.backBtn}>
      <Text style={{ fontSize: 24 }}>←</Text>
    </TouchableOpacity>
    <Text style={styles.headerText}>{date}</Text>
  </View>
);

const InfoRow = ({ roll, bloodGroup, district }: { roll: string; bloodGroup: string; district: string }) => (
  <View style={styles.row}>
    <View style={[styles.box, { backgroundColor: '#ff4d4d', flex: 2 }]}>
      <Text style={styles.boldText}>{roll}</Text>
    </View>
    <View style={[styles.box, { backgroundColor: '#00b341', flex: 1 }]}>
      <Text style={styles.boldText}>{bloodGroup}</Text>
    </View>
    <View style={[styles.box, { backgroundColor: '#0099ff', flex: 1 }]}>
      <Text style={styles.boldText}>{district}</Text>
    </View>
  </View>
);

const RegistrationCard = ({ regNo }: { regNo: string }) => (
  <View style={styles.middleContainer}>
    <View style={styles.regBox}>
      <Text style={styles.regText}>{regNo}</Text>
    </View>
  </View>
);

const FloatingButton = ({ nickname }: { nickname: string }) => (
  <TouchableOpacity activeOpacity={0.8} style={styles.fab}>
    <Text style={styles.boldText}>{nickname}</Text>
  </TouchableOpacity>
);

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#00f9a5" barStyle="dark-content" />
      <Header date="4th April 2026" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <InfoRow roll="22CSE040" bloodGroup="O+" district="Chattogram" />
        <RegistrationCard regNo="110-040-22" />
      </ScrollView>
      <FloatingButton nickname="Imam" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#00f9a5',
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  backBtn: { position: 'absolute', left: 20 },
  headerText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  row: { flexDirection: 'row', height: 100 },
  box: { justifyContent: 'center', alignItems: 'center' },
  boldText: { fontWeight: 'bold', color: '#000' },
  middleContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  regBox: {
    backgroundColor: '#ffbf00',
    paddingVertical: 40,
    paddingHorizontal: 60,
    borderTopLeftRadius: 60,
    borderBottomRightRadius: 60,
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 15,
    elevation: 5,
  },
  regText: { fontSize: 18, fontWeight: 'bold', letterSpacing: 2 },
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    backgroundColor: '#ff33ff',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  }
});