import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ambilSemuaLaporan,
  hapusLaporan,
  initDatabase,
  LaporanLapangan,
  tambahLaporan,
  updateLaporan,
} from './database';

const OPSI_KONDISI: LaporanLapangan['kondisi'][] = [
  'Aman',
  'Perlu Perbaikan',
  'Bahaya',
];

const pesanError = (error: unknown) =>
  error instanceof Error ? error.message : 'Terjadi kesalahan yang tidak diketahui.';

export default function App() {
  const [daftarLaporan, setDaftarLaporan] = useState<LaporanLapangan[]>([]);
  const [lokasi, setLokasi] = useState('');
  const [kondisi, setKondisi] = useState<LaporanLapangan['kondisi']>('Aman');
  const [deskripsi, setDeskripsi] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [siap, setSiap] = useState(false);
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);

  const muatData = useCallback(async () => {
    const data = await ambilSemuaLaporan();
    setDaftarLaporan(data);
  }, []);

  useEffect(() => {
    let masihTerpasang = true;

    const setup = async () => {
      try {
        await initDatabase();
        const data = await ambilSemuaLaporan();
        if (masihTerpasang) {
          setDaftarLaporan(data);
          setSiap(true);
        }
      } catch (error) {
        if (masihTerpasang) {
          Alert.alert('Gagal memuat data', pesanError(error));
        }
      }
    };

    void setup();
    return () => {
      masihTerpasang = false;
    };
  }, []);

  const resetForm = () => {
    setLokasi('');
    setKondisi('Aman');
    setDeskripsi('');
    setEditId(null);
  };

  const handleSimpan = async () => {
    if (!lokasi.trim()) {
      Alert.alert('Validasi', 'Nama lokasi wajib diisi.');
      return;
    }

    setSedangMenyimpan(true);
    try {
      if (editId !== null) {
        await updateLaporan(editId, lokasi.trim(), kondisi, deskripsi.trim());
        Alert.alert('Sukses', 'Laporan berhasil diperbarui.');
      } else {
        await tambahLaporan(lokasi.trim(), kondisi, deskripsi.trim());
        Alert.alert('Sukses', 'Laporan baru berhasil disimpan.');
      }

      resetForm();
      await muatData();
    } catch (error) {
      Alert.alert('Gagal menyimpan laporan', pesanError(error));
    } finally {
      setSedangMenyimpan(false);
    }
  };

  const handleEdit = (item: LaporanLapangan) => {
    setEditId(item.id);
    setLokasi(item.lokasi);
    setKondisi(item.kondisi);
    setDeskripsi(item.deskripsi);
  };

  const handleHapus = (id: number) => {
    Alert.alert('Konfirmasi', 'Hapus laporan kondisi ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await hapusLaporan(id);
            await muatData();
          } catch (error) {
            Alert.alert('Gagal menghapus laporan', pesanError(error));
          }
        },
      },
    ]);
  };

  const getBadgeColor = (status: LaporanLapangan['kondisi']) => {
    switch (status) {
      case 'Aman':
        return '#2e7d32';
      case 'Perlu Perbaikan':
        return '#ed6c02';
      case 'Bahaya':
        return '#d32f2f';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={daftarLaporan}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <Text style={styles.header}>Laporan Kondisi Lapangan</Text>
            <Text style={styles.subtitle}>Catat dan pantau kondisi lokasi secara offline.</Text>

            <View style={styles.formCard}>
              <Text style={styles.label}>Lokasi / Titik Pantau</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Gudang Sektor B / Tiang Listrik #12"
                value={lokasi}
                onChangeText={setLokasi}
                editable={siap && !sedangMenyimpan}
                accessibilityLabel="Lokasi atau titik pantau"
              />

              <Text style={styles.label}>Status Kondisi</Text>
              <View style={styles.statusContainer}>
                {OPSI_KONDISI.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.statusButton,
                      kondisi === item && {
                        backgroundColor: getBadgeColor(item),
                        borderColor: getBadgeColor(item),
                      },
                    ]}
                    onPress={() => setKondisi(item)}
                    disabled={!siap || sedangMenyimpan}
                    accessibilityRole="button"
                    accessibilityState={{ selected: kondisi === item }}
                  >
                    <Text style={[styles.statusText, kondisi === item && styles.selectedStatusText]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Catatan / Deskripsi</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Detail temuan di lapangan..."
                value={deskripsi}
                onChangeText={setDeskripsi}
                multiline
                editable={siap && !sedangMenyimpan}
                accessibilityLabel="Catatan atau deskripsi"
              />

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={[styles.btnSimpan, (!siap || sedangMenyimpan) && styles.btnDisabled]}
                  onPress={handleSimpan}
                  disabled={!siap || sedangMenyimpan}
                  accessibilityRole="button"
                >
                  <Text style={styles.btnText}>
                    {sedangMenyimpan
                      ? 'Menyimpan...'
                      : editId !== null
                        ? 'Update Laporan'
                        : 'Simpan Laporan'}
                  </Text>
                </TouchableOpacity>

                {editId !== null && (
                  <TouchableOpacity
                    style={styles.btnBatal}
                    onPress={resetForm}
                    disabled={sedangMenyimpan}
                    accessibilityRole="button"
                  >
                    <Text style={styles.btnText}>Batal</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <Text style={styles.sectionTitle}>Daftar Laporan</Text>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {siap ? 'Belum ada data laporan lapangan.' : 'Menyiapkan penyimpanan lokal...'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.lokasi}</Text>
              <View style={[styles.badge, { backgroundColor: getBadgeColor(item.kondisi) }]}>
                <Text style={styles.badgeText}>{item.kondisi}</Text>
              </View>
            </View>
            <Text style={styles.cardDate}>{item.tanggal}</Text>
            {item.deskripsi ? <Text style={styles.cardDesc}>{item.deskripsi}</Text> : null}

            <View style={styles.cardActions}>
              <TouchableOpacity onPress={() => handleEdit(item)} accessibilityRole="button">
                <Text style={styles.linkEdit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleHapus(item.id)} accessibilityRole="button">
                <Text style={styles.linkHapus}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f8', paddingHorizontal: 16 },
  listContent: { paddingTop: 16, paddingBottom: 24 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a' },
  subtitle: { color: '#64748b', marginTop: 4, marginBottom: 14 },
  formCard: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 18,
    elevation: 2,
  },
  label: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  textArea: { height: 70, textAlignVertical: 'top' },
  statusContainer: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  statusButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 3,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: { fontSize: 12, fontWeight: '600', color: '#333', textAlign: 'center' },
  selectedStatusText: { color: '#fff' },
  actionRow: { flexDirection: 'row', gap: 10 },
  btnSimpan: {
    flex: 1,
    backgroundColor: '#0284c7',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDisabled: { opacity: 0.6 },
  btnBatal: {
    backgroundColor: '#64748b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a1a', marginBottom: 10 },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 12, marginBottom: 16 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#222', flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  cardDate: { fontSize: 11, color: '#888', marginTop: 2, marginBottom: 6 },
  cardDesc: { fontSize: 14, color: '#444', marginBottom: 10 },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
  },
  linkEdit: { color: '#0284c7', fontWeight: '600' },
  linkHapus: { color: '#d32f2f', fontWeight: '600' },
});
