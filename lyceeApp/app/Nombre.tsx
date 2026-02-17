import React from "react";
import { Text, View, FlatList, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
const local = require('../lycees-donnees-generales-v1.json');

export default function Nombre() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const all = Array.isArray(local) ? local : (local.records ?? []);
    const counts: Record<string, number> = {};
    all.forEach((item: any) => {
      const academie = item.academie || 'Inconnue';
      counts[academie] = (counts[academie] || 0) + 1;
    });
    const rows = Object.entries(counts)
      .map(([nom, total]) => ({ nom, total }))
      .sort((a, b) => b.total - a.total);
    setItems(rows);
    setLoading(false);
  }, []);

  if (loading) return <View style={styles.center}><Text>Chargement...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Nombre de lycées par académie</Text>
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.academie}>{item.nom}</Text>
            <Text style={styles.count}>{item.total}</Text>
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
  row: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between' },
  academie: { fontSize: 16, fontWeight: '600' },
  count: { fontSize: 16, fontWeight: '700', color: '#2f80ed' }
});