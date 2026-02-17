import React from "react";
import { Text, View, FlatList, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
const local = require('../lycees-donnees-generales-v1.json');

export default function Mail() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const all = Array.isArray(local) ? local : (local.records ?? []);
    const list = all.filter((item: any) => {
      const academie = (item.academie || '').toString().toLowerCase();
      return academie.includes('créteil') || academie.includes('creteil');
    });
    setItems(list);
    setLoading(false);
  }, []);

  if (loading) return <View style={styles.center}><Text>Chargement...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Emails — Académie de Créteil ({items.length})</Text>
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.nom_etablissement || 'Nom inconnu'}</Text>
            <Text style={styles.email}>{item.mail || item.email || 'Email inconnu'}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  row: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  name: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  email: { fontSize: 13, color: '#2f80ed' }
});
