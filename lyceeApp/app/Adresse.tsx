import React from "react";
import { Text, View, FlatList, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
const local = require('../lycees-donnees-generales-v1.json');

export default function Adresse() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const all = Array.isArray(local) ? local : (local.records ?? []);
    const list = all.filter((item: any) => {
      const academie = (item.academie || '').toString().toLowerCase();
      const dateMaj = (item.date_maj || '').toString();
      return (academie.includes('créteil') || academie.includes('creteil')) && dateMaj.startsWith('2026');
    });
    setItems(list);
    setLoading(false);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Adresses — Créteil ({items.length})</Text>
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.nom_etablissement}</Text>
            <Text style={styles.address}>{item.adresse_postale}</Text>
            <Text style={styles.postal}>{item.code_postal}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: '#fff' 
},
 
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
},

  header: { 
    fontSize: 18, 
    fontWeight: '700',
    marginBottom: 8 
},

  row: { 
    paddingVertical: 10, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
},

  name: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 4 
},

  address: { 
    fontSize: 14, 
    color: '#333', 
    marginBottom: 2 
},

  postal: { 
    fontSize: 13, 
    color: '#999' 
}

});
