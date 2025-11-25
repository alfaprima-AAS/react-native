// alamat.jsx
import { FlatList, StyleSheet, Text, View } from "react-native";

const dataAlamat = [
  { id: "1", nama: "Toko Bakso Tikus" },
  { id: "2", nama: "Jln, Ku Tak Tau Apa Yang Terjadi " },
  { id: "3", nama: "082289992928291" },
  { id: "4", nama: "Pak Tidak Selamet" },
];

// Pastikan Anda mengekspor fungsi ini dengan nama AlamatScreen
export default function AlamatScreen() {
  return (
    <View style={styles.container}>
        <Text style={styles.header}>Daftar Alamat</Text>
        <FlatList
            data={dataAlamat}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <View style={styles.listItem}>
                    <Text>{item.nama}</Text>
                </View>
            )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    listItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    }
});