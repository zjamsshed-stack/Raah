import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../navigation/Navigation';

const API_URL = 'https://raah-backend.vercel.app/api';

export default function CreateRideScreen({ navigation }) {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [departureTime, setDepartureTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pricePerSeat, setPricePerSeat] = useState('');
  const [totalSeats, setTotalSeats] = useState('4');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carColor, setCarColor] = useState('');
  const [carNumber, setCarNumber] = useState('');
  const [allowLuggage, setAllowLuggage] = useState(true);
  const [allowPets, setAllowPets] = useState(false);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDateChange = (event, selectedDate) => {
    if (selectedDate) {
      setDepartureTime(selectedDate);
    }
    setShowDatePicker(false);
  };

  const handleCreateRide = async () => {
    if (!fromCity || !toCity || !pricePerSeat || !totalSeats || !carBrand || !carModel) {
      Alert.alert('Ошибка', 'Заполните все обязательные поля');
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await axios.post(
        `${API_URL}/rides/create`,
        {
          fromCity,
          toCity,
          departureTime: departureTime.toISOString(),
          pricePerSeat: parseFloat(pricePerSeat),
          totalSeats: parseInt(totalSeats),
          car: {
            brand: carBrand,
            model: carModel,
            color: carColor,
            plate: carNumber
          },
          allowLuggage,
          allowPets,
          notes,
          estimatedDuration: 120,
          estimatedDistance: 200
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.data.success) {
        Alert.alert('Успех', 'Маршрут создан успешно');
        // Очистка формы
        setFromCity('');
        setToCity('');
        setPricePerSeat('');
        setTotalSeats('4');
        setCarBrand('');
        setCarModel('');
        setCarColor('');
        setCarNumber('');
        setNotes('');
      }
    } catch (error) {
      Alert.alert('Ошибка', error.response?.data?.message || 'Ошибка создания маршрута');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Создать новый маршрут</Text>

          {/* Маршрут */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Маршрут</Text>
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

            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar" size={18} color={COLORS.primary} />
              <Text style={styles.dateText}>
                {departureTime.toLocaleString('ru-RU', { 
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={departureTime}
              mode="datetime"
              display="spinner"
              onChange={handleDateChange}
            />
          )}

          {/* Цена и места */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Цена и места</Text>
            <View style={styles.row}>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Цена за место (ТЈ)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Например: 50"
                  placeholderTextColor="#999"
                  value={pricePerSeat}
                  onChangeText={setPricePerSeat}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Всего мест</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1-8"
                  placeholderTextColor="#999"
                  value={totalSeats}
                  onChangeText={setTotalSeats}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Авто */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Информация об авто</Text>
            <TextInput
              style={styles.input}
              placeholder="Марка (например: Daewoo, Hyundai)"
              placeholderTextColor="#999"
              value={carBrand}
              onChangeText={setCarBrand}
            />
            <TextInput
              style={styles.input}
              placeholder="Модель"
              placeholderTextColor="#999"
              value={carModel}
              onChangeText={setCarModel}
            />
            <TextInput
              style={styles.input}
              placeholder="Цвет"
              placeholderTextColor="#999"
              value={carColor}
              onChangeText={setCarColor}
            />
            <TextInput
              style={styles.input}
              placeholder="Номер автомобиля"
              placeholderTextColor="#999"
              value={carNumber}
              onChangeText={setCarNumber}
            />
          </View>

          {/* Дополнения */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Дополнительно</Text>

            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setAllowLuggage(!allowLuggage)}
            >
              <View style={[styles.checkbox, allowLuggage && styles.checked]}>
                {allowLuggage && <Ionicons name="checkmark" size={14} color={COLORS.white} />}
              </View>
              <Text style={styles.checkboxLabel}>Разрешить багаж</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setAllowPets(!allowPets)}
            >
              <View style={[styles.checkbox, allowPets && styles.checked]}>
                {allowPets && <Ionicons name="checkmark" size={14} color={COLORS.white} />}
              </View>
              <Text style={styles.checkboxLabel}>Разрешить домашних животных</Text>
            </TouchableOpacity>

            <Text style={styles.sectionLabel}>Примечания</Text>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Дополнительная информация о маршруте..."
              placeholderTextColor="#999"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Button */}
          <TouchableOpacity
            style={[styles.createBtn, loading && styles.disabled]}
            onPress={handleCreateRide}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Ionicons name="add-circle" size={18} color={COLORS.white} />
                <Text style={styles.createBtnText}>СОЗДАТЬ МАРШРУТ</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9'
  },
  scrollView: {
    flex: 1
  },
  content: {
    padding: 16,
    paddingBottom: 32
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 24
  },
  section: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 12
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
  textarea: {
    textAlignVertical: 'top',
    height: 100
  },
  row: {
    flexDirection: 'row',
    gap: 12
  },
  inputWrapper: {
    flex: 1
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 6
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    gap: 12,
    backgroundColor: COLORS.light
  },
  dateText: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '500'
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white
  },
  checked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  checkboxLabel: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '500'
  },
  createBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  createBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold'
  },
  disabled: {
    opacity: 0.6
  }
});
