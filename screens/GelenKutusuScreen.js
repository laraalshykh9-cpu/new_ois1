import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const messagesData = [
  {
    id: '1',
    sender: 'Öğr. Gör. SEVİM PİLAVCI',
    subject: 'Ders Programı Değişikliği',
    message: 'Merhaba arkadaşlar, bu haftaki dersimiz Cuma günü saat 14:00\'e alınmıştır. Lütfen programınızı buna göre ayarlayınız.',
    date: '12 May 14:30',
  },
  {
    id: '2',
    sender: 'Prof. Dr. AHMET YILMAZ',
    subject: 'Proje Teslimi Hakkında',
    message: 'Proje teslim tarihleri ile ilgili detaylar sisteme yüklenmiştir. Lütfen son teslim tarihine dikkat ediniz.',
    date: '10 May 09:15',
  },
];

export default function GelenKutusuScreen({ navigation }) {
  const renderMessage = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('MesajlasmaScreen', { messageData: item })}
    >
      <View style={styles.cardLeftBar} />
      <View style={styles.cardContent}>
        <View style={styles.cardTopRow}>
          <Text style={styles.senderName}>{item.sender}</Text>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>
        <Text style={styles.subjectText}>{item.subject}</Text>
        <Text style={styles.messageSnippet} numberOfLines={2}>{item.message}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gelen Kutusu</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.container}>
        {messagesData.length > 0 ? (
          <FlatList
            data={messagesData}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="mail-open-outline" size={64} color="#CBD5E1" />
            <Text style={styles.emptyStateText}>Henüz bir mesaj bulunmamaktadır.</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E293B',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    paddingHorizontal: 16,
    paddingVertical: 16,
    ...Platform.select({
      android: {
        paddingTop: 40,
      }
    })
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9', // Light gray background
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardLeftBar: {
    width: 6,
    backgroundColor: '#3B82F6', // Blue theme color
  },
  cardContent: {
    flex: 1,
    padding: 16,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  senderName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    flex: 1,
  },
  dateText: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 8,
  },
  subjectText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  messageSnippet: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyStateText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
});
