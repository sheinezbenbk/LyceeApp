import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
const local = require('../lycees-donnees-generales-v1.json');

export default function AcLyceePro() {
    const [result, setResult] = useState<any>(null);

    useEffect(() => {
        const all = Array.isArray(local) ? local : (local.records ?? []);
        const counts: Record<string, number> = {};
        all.forEach((item: any) => {
            if ((item.nature_uai || '').toString().toLowerCase().includes('professionnel')) {
                const academie = item.academie;
                counts[academie] = (counts[academie] || 0) + 1;
            }
        });
        let maxAcademie = '';
        let maxCount = 0;
        Object.entries(counts).forEach(([academie, count]) => {
            if (count > maxCount) {
                maxCount = count;
                maxAcademie = academie;
            }
        });
        setResult({ nom: maxAcademie, total: maxCount });
    },
        []);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Académie avec le plus de lycées professionnels</Text>
            {result && (
                <View style={styles.resultBox}>
                    <Text style={styles.academie}>{result.nom}</Text>
                    <Text style={styles.count}>{result.total} lycées professionnels</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
        justifyContent: 'center'
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    header: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
        textAlign: 'center'
    },

    resultBox: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f0f4ff',
        borderRadius: 10
    },

    academie: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2f80ed',
        marginBottom: 8
    },

    count: {
        fontSize: 16,
        color: '#666'
    },
    noData: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center'
    }

});
