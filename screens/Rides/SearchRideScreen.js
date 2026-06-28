import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  SafeAreaView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../navigation/Navigation';

const API_URL = 'https://raah-backend.vercel.app/api';

export default function SearchRideScreen({ navigation }) {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState('');
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!fromCity || !toCity || !date) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await axios.get(`${API_URL}/rides/search`, {
        params: { fromCity, toCity, date },
        headers: { Authorization: `Bearer ${token}` }
      });

      setRides(response.data.rides);
      setSearched(true);
    } catch (error) {
      Alert.alert('Ошибка', error.response?.data?.message || 'Ошибка поиска');
    } finally {
      setLoading(false);
    }
  };

  const renderRideCard = ({ item }) => (
    <TouchableOpacity
      style={styles.rideCard}
      onPress={() => navigation.navigate('RideDetails', { rideId: item._id })}
    >
      <View style={styles.routeInfo}>
        <View style={styles.cityRow}>
          <Ionicons name="location" size={20} color={COLORS.primary} />
          <View style={styles.cityDetails}>
            <Text style={styles.cityName}>{item.from.city}</Text>
            <Text style={styles.time}>{new Date(item.departureTime).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.cityRow}>
          <Ionicons name="location" size={20} color={COLORS.primary} />
          <View style={styles.cityDetails}>
            <Text style={styles.cityName}>{item.to.city}</Text>
            <Text style={styles.time}>{item.estimatedDuration} мин</Text>
          </View>
        </View>
      </View>

      <View style={styles.driverInfo}>
        <Image
          source={{ uri: item.driver.avatar || 'https://via.placeholder.com/40' }}
          style={styles.avatar}
        />
        <View style={styles.driverDetails}>
          <Text style={styles.driverName}>{item.driver.firstName} {item.driver.lastName}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#FFB800" />
            <Text style={styles.rating}>{item.driver.rating.average.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.priceSeats}>
          <Text style={styles.price}>{item.pricePerSeat} ТЈ</Text>
          <Text style={styles.seats}>{item.availableSeats} мест</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <Text style={styles.sectionTitle}>Поиск поездки</Text>

        <TextInput
          style={styles.input}
          placeholder="Откуда?"
          placeholderTextColor="#999"
          value={fromCity}
          onChangeText={setFromCity}
        />

        <TextInput
          style={styles.input}
          placeholder="Куда?"
          placeholderTextColor="#999"
          value={toCity}
          onChangeText={setToCity}
        />

        <TextInput
          style={styles.input}
          placeholder="Дата (YYYY-MM-DD)"
          placeholderTextColor="#999"
          value={date}
          onChangeText={setDate}
        />

        <TouchableOpacity
          style={styles.searchBtn}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name="search" size={18} color="white" />
              <Text style={styles.searchBtnText}>ПОИСК</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {searched && (
        <View style={styles.resultsContainer}>
          {rides.length > 0 ? (
            <FlatList
              data={rides}
              renderItem={renderRideCard}
              keyExtractor={(item) => item._id}
              scrollEnabled={false}
              contentContainerStyle={styles.listContent}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={48} color="#CCC" />
              <Text style={styles.emptyText}>Нет доступных маршрутов</Text>
              <Text style={styles.emptySubtext}>Попробуйте изменить дату или города</Text>
            </View>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9'
  },
  searchBar: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 16
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginBottom: 12,
    backgroundColor: COLORS.light
  },
  searchBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  searchBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold'
  },
  resultsContainer: {
    flex: 1,
    padding: 12
  },
  listContent: {
    gap: 12
  },
  rideCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  routeInfo: {
    marginBottom: 16
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  cityDetails: {
    flex: 1
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark
  },
  time: {
    fontSize: 12,
    color: '#999',
    marginTop: 4
  },
  divider: {
    height: 20,
    width: 2,
    backgroundColor: COLORS.primary,
    marginLeft: 9,
    marginVertical: 8
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20
  },
  driverDetails: {
    flex: 1,
    marginLeft: 12
  },
  driverName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4
  },
  rating: {
    fontSize: 12,
    color: '#666'
  },
  priceSeats: {
    alignItems: 'flex-end'
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary
  },
  seats: {
    fontSize: 12,
    color: '#999',
    marginTop: 4
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginTop: 16
  },
  emptySubtext: {
    fontSize: 13,
    color: '#999',
    marginTop: 8
  }
});
