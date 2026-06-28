import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
  KeyboardAvoidingView,
  ScrollView
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../navigation/Navigation';

const API_URL = 'https://raah-backend.vercel.app/api';

export default function RegisterScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState('both');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!firstName || !lastName || !phoneNumber || !password) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Ошибка', 'Пароли не совпадают');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Ошибка', 'Пароль должен быть минимум 6 символов');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        firstName,
        lastName,
        phoneNumber,
        password,
        userType
      });

      if (response.data.success) {
        await AsyncStorage.setItem('userToken', response.data.token);
        await AsyncStorage.setItem('userType', response.data.user.userType);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));

        Alert.alert('Успех', 'Аккаунт создан успешно');
      }
    } catch (error) {
      Alert.alert('Ошибка', error.response?.data?.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.logo}>RAAH</Text>
            <Text style={styles.tagline}>Создайте ваш аккаунт</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.label}>Имя</Text>
            <TextInput
              style={styles.input}
              placeholder="Ваше имя"
              placeholderTextColor="#999"
              value={firstName}
              onChangeText={setFirstName}
              editable={!loading}
            />

            <Text style={styles.label}>Фамилия</Text>
            <TextInput
              style={styles.input}
              placeholder="Ваша фамилия"
              placeholderTextColor="#999"
              value={lastName}
              onChangeText={setLastName}
              editable={!loading}
            />

            <Text style={styles.label}>Номер телефона</Text>
            <TextInput
              style={styles.input}
              placeholder="+992 XX XXX XXXX"
              placeholderTextColor="#999"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              editable={!loading}
            />

            <Text style={styles.label}>Пароль</Text>
            <TextInput
              style={styles.input}
              placeholder="Минимум 6 символов"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
            />

            <Text style={styles.label}>Подтвердите пароль</Text>
            <TextInput
              style={styles.input}
              placeholder="Повторите пароль"
              placeholderTextColor="#999"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              editable={!loading}
            />

            <Text style={styles.label}>Тип аккаунта</Text>
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  userType === 'passenger' && styles.typeActive
                ]}
                onPress={() => setUserType('passenger')}
              >
                <Text style={[
                  styles.typeText,
                  userType === 'passenger' && styles.typeTextActive
                ]}>
                  Пассажир
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  userType === 'driver' && styles.typeActive
                ]}
                onPress={() => setUserType('driver')}
              >
                <Text style={[
                  styles.typeText,
                  userType === 'driver' && styles.typeTextActive
                ]}>
                  Водитель
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  userType === 'both' && styles.typeActive
                ]}
                onPress={() => setUserType('both')}
              >
                <Text style={[
                  styles.typeText,
                  userType === 'both' && styles.typeTextActive
                ]}>
                  Оба
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.registerBtn, loading && styles.disabled]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.registerBtnText}>ЗАРЕГИСТРИРОВАТЬСЯ</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Уже есть аккаунт? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerLink}>Войти</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white
  },
  content: {
    flex: 1,
    padding: 24
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 8
  },
  tagline: {
    fontSize: 14,
    color: '#666'
  },
  form: {
    width: '100%'
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 8
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginBottom: 16,
    backgroundColor: COLORS.light
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10
  },
  typeBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center'
  },
  typeActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  typeText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '600'
  },
  typeTextActive: {
    color: COLORS.white
  },
  registerBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 20
  },
  registerBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold'
  },
  disabled: {
    opacity: 0.6
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 20
  },
  footerText: {
    color: '#666',
    fontSize: 13
  },
  footerLink: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: 'bold'
  }
});
