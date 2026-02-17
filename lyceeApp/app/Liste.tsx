import React from "react";
import { Text, View, FlatList, StyleSheet} from "react-native";
import { useState, useEffect } from "react";
const local = require('../lycees-donnees-generales-v1.json');

export default function Liste() {
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        (async () => {
          const all = Array.isArray(local) ? local : (local.records ?? []);
          const list = all.filter((item: any) => {
            const commune = (item.libelle || '').toString().toLowerCase();
            const statut = (item.statut || '').toString().toLowerCase();
            return commune.includes('paris') && statut.includes('priv');
          });
          if (mounted) setItems(list);
          setLoading(false);
        })();
        return () => { mounted = false; };
    }, []);

    if (loading) return <View style={styles.center}><Text>Chargement...</Text></View>;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Lycées privés sous contrat — Paris ({items.length})</Text>
            <FlatList
                data={items}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={styles.name}>{item.nom_etablissement || 'Nom inconnu'}</Text>
                        <Text style={styles.small}>{item.adresse_postale || ''}</Text>
                        <Text style={styles.small}>{item.mail || ''}</Text>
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
    row: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
    name: { fontSize: 16, fontWeight: '600' },
    small: { fontSize: 13, color: '#666', marginTop: 4 }
});