import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, Platform, Alert,
} from 'react-native';

const C = {
  primary: '#7B2CBF', primaryDark: '#5A189A', primaryLight: '#9D4EDD',
  accent: '#00E5AD', accentDark: '#00B388', bg: '#F4F1FA', white: '#FFFFFF',
  dark: '#1A1A2E', gray: '#6B6B80', line: '#EBEBF0', gold: '#FFB800', danger: '#FF4757',
  blue: '#3A86FF',
};

const T = {
  ru: {
    welcome: 'Добро пожаловать!', phone: 'НОМЕР ТЕЛЕФОНА', password: 'ПАРОЛЬ', login: 'ВОЙТИ',
    noAccount: 'Нет аккаунта? ', register: 'Зарегистрироваться',
    regTitle: 'Регистрация', regSub: 'Создай аккаунт за минуту',
    name: 'ИМЯ', namePh: 'Ахад Каримов', passPh: 'Придумай пароль',
    iWantBe: 'Я хочу быть', passenger: '🧍 Пассажир', driver: '🚗 Водитель', both: '🔄 Оба',
    regBtn: 'ЗАРЕГИСТРИРОВАТЬСЯ', hi: 'Привет,', whereGo: '🔍  Куда едешь?',
    popular: 'Популярные маршруты', nearest: 'Ближайшая поездка',
    today: 'Сегодня', confirmed: 'Подтв.', seats: 'мест',
    findRide: 'Найти поездку', from: 'ОТКУДА', to: 'КУДА', findBtn: '🔍 НАЙТИ',
    rides: 'поездки', reviews: 'отзывов', sortBy: 'Сортировка',
    cheapest: '💰 Дешевле', earliest: '⏰ Раньше', topRated: '⭐ Рейтинг', allF: 'Все',
    detail: 'Детали поездки', route: 'МАРШРУТ', departure: 'Отправление',
    arrival: 'Прибытие', perSeat: 'за место', car: 'АВТОМОБИЛЬ',
    freeSeats: 'свободных мест', luggage: '✅ Багаж', pets: '❌ Животные',
    bookBtn: '🎫 ЗАБРОНИРОВАТЬ', trips: 'поездок', writeMsg: 'Написать водителю',
    createTitle: 'Создать маршрут', createSub: 'Твой маршрут увидят пассажиры',
    price: 'ЦЕНА (ТЈ)', seatsLabel: 'МЕСТ', publishBtn: '🚀 ОПУБЛИКОВАТЬ',
    published: 'опубликован!',
    myTrips: 'Мои поездки', payments: 'Платежи', reviewsM: 'Отзывы',
    notifications: 'Уведомления', settings: 'Настройки', logout: 'Выйти',
    tripsStat: 'Поездки', ratingStat: 'Рейтинг', paxStat: 'Пассажиров',
    navHome: 'Главная', navSearch: 'Поиск', navIntl: 'Страны', navTrips: 'Поездки', navProfile: 'Профиль',
    chatTitle: 'Чат', online: 'в сети', typeMsg: 'Сообщение...', send: 'Отправить',
    historyTitle: 'Мои поездки', tabActive: 'Активные', tabDone: 'Завершённые',
    statusActive: 'Активна', statusDone: 'Завершена', noTrips: 'Пока нет поездок',
    reviewsTitle: 'Отзывы', yourRating: 'Ваша оценка',
    reviewPh: 'Напишите отзыв...', sendReview: 'Отправить отзыв', reviewThanks: 'Спасибо за отзыв!',
    people: '🧍 Люди', parcels: '📦 Посылки',
    intlTitle: 'Между странами', intlSub: 'Поездки в Узбекистан и Россию',
    country: 'СТРАНА', verified: '✅ Проверен', notVerified: 'Не проверен',
    shareTrip: '📤 Поделиться с близкими', shareDone: 'Маршрут отправлен близким!',
    sos: '🆘 SOS', sosMsg: 'Сигнал SOS отправлен! Близкие получат вашу геолокацию.',
    safety: 'БЕЗОПАСНОСТЬ',
    parcelTitle: 'Отправить посылку', parcelWhat: 'ЧТО ОТПРАВЛЯЕТЕ', parcelSize: 'РАЗМЕР',
    pDocs: '📄 Документы', pSmall: '📦 Коробка', pBag: '🛍️ Сумка', pKeys: '🔑 Ключи',
    receiverPhone: 'ТЕЛЕФОН ПОЛУЧАТЕЛЯ', findCourier: '📦 НАЙТИ ВОДИТЕЛЯ',
    parcelComment: 'Комментарий (необязательно)', couriersFound: 'Водители на этом маршруте',
    takeParcel: 'Возьмёт посылку', parcelSent: 'Запрос отправлен водителям!',
  },
  tj: {
    welcome: 'Хуш омадед!', phone: 'РАҚАМИ ТЕЛЕФОН', password: 'РАМЗ', login: 'ВОРИД ШУДАН',
    noAccount: 'Ҳисоб надоред? ', register: 'Бақайдгирӣ',
    regTitle: 'Бақайдгирӣ', regSub: 'Дар як дақиқа ҳисоб созед',
    name: 'НОМ', namePh: 'Аҳад Каримов', passPh: 'Рамз эҷод кунед',
    iWantBe: 'Ман мехоҳам бошам', passenger: '🧍 Мусофир', driver: '🚗 Ронанда', both: '🔄 Ҳардуи',
    regBtn: 'БАҚАЙДГИРӢ', hi: 'Салом,', whereGo: '🔍  Ба куҷо меравед?',
    popular: 'Масирҳои машҳур', nearest: 'Сафари наздиктарин',
    today: 'Имрӯз', confirmed: 'Тасдиқ', seats: 'ҷой',
    findRide: 'Ёфтани сафар', from: 'АЗ КУҶО', to: 'БА КУҶО', findBtn: '🔍 ҶУСТУҶӮ',
    rides: 'сафар', reviews: 'шарҳ', sortBy: 'Тартиб',
    cheapest: '💰 Арзонтар', earliest: '⏰ Зудтар', topRated: '⭐ Рейтинг', allF: 'Ҳама',
    detail: 'Тафсилоти сафар', route: 'МАСИР', departure: 'Ҳаракат',
    arrival: 'Расидан', perSeat: 'барои ҷой', car: 'МОШИН',
    freeSeats: 'ҷойи холӣ', luggage: '✅ Бағоҷ', pets: '❌ Ҳайвонот',
    bookBtn: '🎫 БАНД КАРДАН', trips: 'сафар', writeMsg: 'Ба ронанда навиштан',
    createTitle: 'Сохтани масир', createSub: 'Масири шуморо мусофирон мебинанд',
    price: 'НАРХ (ТЈ)', seatsLabel: 'ҶОЙ', publishBtn: '🚀 НАШР',
    published: 'нашр шуд!',
    myTrips: 'Сафарҳои ман', payments: 'Пардохтҳо', reviewsM: 'Шарҳҳо',
    notifications: 'Огоҳиномаҳо', settings: 'Танзимот', logout: 'Баромадан',
    tripsStat: 'Сафарҳо', ratingStat: 'Рейтинг', paxStat: 'Мусофирон',
    navHome: 'Асосӣ', navSearch: 'Ҷустуҷӯ', navIntl: 'Кишварҳо', navTrips: 'Сафарҳо', navProfile: 'Профил',
    chatTitle: 'Чат', online: 'дар алоқа', typeMsg: 'Паём...', send: 'Фиристодан',
    historyTitle: 'Сафарҳои ман', tabActive: 'Фаъол', tabDone: 'Анҷомёфта',
    statusActive: 'Фаъол', statusDone: 'Анҷом ёфт', noTrips: 'Ҳоло сафар нест',
    reviewsTitle: 'Шарҳҳо', yourRating: 'Баҳои шумо',
    reviewPh: 'Шарҳ нависед...', sendReview: 'Фиристодани шарҳ', reviewThanks: 'Ташаккур барои шарҳ!',
    people: '🧍 Одамон', parcels: '📦 Бастаҳо',
    intlTitle: 'Байни кишварҳо', intlSub: 'Сафар ба Ӯзбекистон ва Русия',
    country: 'КИШВАР', verified: '✅ Тасдиқшуда', notVerified: 'Тасдиқнашуда',
    shareTrip: '📤 Бо наздикон мубодила', shareDone: 'Масир ба наздикон фиристода шуд!',
    sos: '🆘 SOS', sosMsg: 'Сигнали SOS фиристода шуд! Наздикон ҷойгиршавии шуморо мегиранд.',
    safety: 'АМНИЯТ',
    parcelTitle: 'Фиристодани баста', parcelWhat: 'ЧӢ МЕФИРИСТЕД', parcelSize: 'АНДОЗА',
    pDocs: '📄 Ҳуҷҷатҳо', pSmall: '📦 Қуттӣ', pBag: '🛍️ Халта', pKeys: '🔑 Калидҳо',
    receiverPhone: 'ТЕЛЕФОНИ ГИРАНДА', findCourier: '📦 ЁФТАНИ РОНАНДА',
    parcelComment: 'Шарҳ (ихтиёрӣ)', couriersFound: 'Ронандагон дар ин масир',
    takeParcel: 'Бастаро мегирад', parcelSent: 'Дархост ба ронандагон фиристода шуд!',
  },
};

const CITIES = ['Душанбе', 'Худжанд', 'Бохтар', 'Куляб', 'Хорог', 'Истаравшан', 'Турсунзаде', 'Канибадам', 'Исфара', 'Пенджикент', 'Вахдат', 'Гиссар', 'Яван', 'Нурек', 'Рогун', 'Дангара', 'Восе', 'Фархор', 'Пяндж', 'Шахритус', 'Леваканд', 'Деваштич', 'Спитамен', 'Бободжон Гафуров', 'Айни', 'Муминабад', 'Ховалинг', 'Ванч', 'Рушан', 'Ишкашим', 'Мургаб', 'Рашт', 'Тавильдара'];

// Таджикские города идут первыми (приоритет рынка ТЈ), затем города соседней страны
const UZ_CITIES = ['Худжанд', 'Исфара', 'Истаравшан', 'Канибадам', 'Пенджикент', 'Душанбе', 'Бободжон Гафуров', 'Ташкент', 'Самарканд', 'Бухара', 'Наманган', 'Андижан', 'Фергана', 'Коканд'];
const RU_CITIES = ['Душанбе', 'Худжанд', 'Бохтар', 'Куляб', 'Исфара', 'Истаравшан', 'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Самара', 'Нижний Новгород', 'Челябинск', 'Красноярск'];

const RIDES = [
  { id: 1, name: 'Бахтиёр Р.', rating: 4.9, reviews: 124, from: 'Худжанд', to: 'Душанбе', time: '08:00', arrive: '13:00', duration: '5 ч', price: 50, seats: 3, car: 'Daewoo Nexia · Белый', verified: true },
  { id: 2, name: 'Лола М.', rating: 4.7, reviews: 89, from: 'Худжанд', to: 'Душанбе', time: '10:30', arrive: '15:30', duration: '5 ч', price: 65, seats: 1, car: 'Hyundai Sonata · Серый', verified: true },
  { id: 3, name: 'Сарвар Т.', rating: 4.8, reviews: 56, from: 'Худжанд', to: 'Душанбе', time: '12:00', arrive: '17:30', duration: '5.5 ч', price: 45, seats: 4, car: 'Chevrolet Spark · Синий', verified: false },
];

const INTL_RIDES = [
  { id: 101, name: 'Рустам Х.', rating: 4.9, reviews: 78, from: 'Исфара', to: 'Коканд', time: '07:00', arrive: '09:30', duration: '2.5 ч', price: 120, seats: 3, car: 'Toyota Camry · Чёрный', verified: true },
  { id: 102, name: 'Анвар Ш.', rating: 4.8, reviews: 45, from: 'Исфара', to: 'Наманган', time: '08:00', arrive: '10:00', duration: '2 ч', price: 100, seats: 2, car: 'Chevrolet Lacetti · Белый', verified: true },
  { id: 103, name: 'Икром Д.', rating: 4.6, reviews: 33, from: 'Худжанд', to: 'Ташкент', time: '06:00', arrive: '11:00', duration: '5 ч', price: 200, seats: 4, car: 'Kia Carnival · Серый', verified: true },
];

const RU_RIDES = [
  { id: 201, name: 'Фирдавс Н.', rating: 4.9, reviews: 92, from: 'Москва', to: 'Худжанд', time: '05:00', arrive: '3 дня', duration: '~3 дня', price: 1500, seats: 3, car: 'VW Multivan · Серый', verified: true },
  { id: 202, name: 'Шахром К.', rating: 4.7, reviews: 41, from: 'Новосибирск', to: 'Душанбе', time: '06:00', arrive: '4 дня', duration: '~4 дня', price: 2000, seats: 2, car: 'Toyota Hiace · Белый', verified: true },
];

const HISTORY_ACTIVE = [
  { id: 11, from: 'Худжанд', to: 'Душанбе', date: 'Сегодня · 08:00', driver: 'Бахтиёр Р.', price: 50, status: 'active' },
];
const HISTORY_DONE = [
  { id: 21, from: 'Душанбе', to: 'Куляб', date: '15 июня · 09:00', driver: 'Сарвар Т.', price: 80, status: 'done' },
  { id: 22, from: 'Бохтар', to: 'Душанбе', date: '2 июня · 14:00', driver: 'Лола М.', price: 35, status: 'done' },
];

const REVIEWS = [
  { id: 1, name: 'Фарход К.', rating: 5, text: 'Отличный водитель, ехали комфортно и быстро!', date: '20 июня' },
  { id: 2, name: 'Зарина М.', rating: 5, text: 'Вежливый, аккуратно водит. Рекомендую!', date: '12 июня' },
  { id: 3, name: 'Далер Н.', rating: 4, text: 'Всё хорошо, немного опоздал на старт.', date: '5 июня' },
];

const CHAT = [
  { id: 1, me: false, text: 'Добрый день! Я забронировал место. Где посадка?' },
  { id: 2, me: true, text: 'Привет! Встречаемся у центрального парка в 11:45' },
  { id: 3, me: false, text: 'Хорошо, буду там! Спасибо 👍' },
  { id: 4, me: true, text: 'Машина: Nexia белый, номер TJ-234-AB' },
];

function LangToggle({ lang, setLang }) {
  return (
    <View style={s.langWrap}>
      <TouchableOpacity onPress={() => setLang('ru')} style={[s.langBtn, lang === 'ru' && s.langOn]}>
        <Text style={[s.langTxt, lang === 'ru' && s.langTxtOn]}>RU</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setLang('tj')} style={[s.langBtn, lang === 'tj' && s.langOn]}>
        <Text style={[s.langTxt, lang === 'tj' && s.langTxtOn]}>TJ</Text>
      </TouchableOpacity>
    </View>
  );
}

function Field({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput style={s.input} value={value} onChangeText={onChangeText} placeholder={placeholder}
        placeholderTextColor={C.gray} secureTextEntry={secureTextEntry} keyboardType={keyboardType} />
    </View>
  );
}

function Btn({ title, onPress, color }) {
  return (
    <TouchableOpacity style={[s.btn, color && { backgroundColor: color }]} onPress={onPress} activeOpacity={0.85}>
      <Text style={s.btnTxt}>{title}</Text>
    </TouchableOpacity>
  );
}

function Chips({ items, value, onPick }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {items.map((c) => (
        <TouchableOpacity key={c} onPress={() => onPick(c)} style={[s.chip, value === c && s.chipOn]}>
          <Text style={[s.chipTxt, value === c && { color: C.white }]}>{c}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function ModeToggle({ mode, setMode, t }) {
  return (
    <View style={s.modeRow}>
      <TouchableOpacity style={[s.modeBtn, mode === 'people' && s.modeBtnOn]} onPress={() => setMode('people')}>
        <Text style={[s.modeTxt, mode === 'people' && { color: C.white }]}>{t.people}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[s.modeBtn, mode === 'parcel' && s.modeBtnOn]} onPress={() => setMode('parcel')}>
        <Text style={[s.modeTxt, mode === 'parcel' && { color: C.white }]}>{t.parcels}</Text>
      </TouchableOpacity>
    </View>
  );
}

function RideCard({ r, onPress, t }) {
  return (
    <TouchableOpacity style={s.rideCard} onPress={onPress}>
      <View style={{ flexDirection: 'row' }}>
        <View style={s.avatar}><Text style={{ fontSize: 18 }}>👤</Text></View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={s.rideName}>{r.name}</Text>
              {r.verified && <Text style={s.verifiedBadge}>  ✅</Text>}
            </View>
            <Text style={s.ridePrice}>{r.price} ТЈ</Text>
          </View>
          <Text style={s.rideStars}>★ {r.rating} <Text style={{ color: C.gray }}>({r.reviews} {t.reviews})</Text></Text>
          <Text style={s.rideCar}>🚗 {r.car}</Text>
        </View>
      </View>
      <View style={s.timeRow}>
        <View style={{ alignItems: 'center' }}><Text style={s.timeBig}>{r.time}</Text><Text style={s.timeSm}>{t.departure}</Text></View>
        <View style={{ flex: 1, alignItems: 'center' }}><Text style={s.timeSm}>{r.duration}</Text><View style={s.dash} /></View>
        <View style={{ alignItems: 'center' }}><Text style={s.timeBig}>{r.arrive}</Text><Text style={s.timeSm}>{t.arrival}</Text></View>
        <View style={s.seat}><Text style={s.seatTxt}>💺 {r.seats}</Text></View>
      </View>
    </TouchableOpacity>
  );
}

function ParcelForm({ cities, t }) {
  const [from, setFrom] = useState(cities[0]);
  const [to, setTo] = useState(cities[1]);
  const [size, setSize] = useState('docs');
  const [rphone, setRphone] = useState('');
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);
  const sizes = [
    { id: 'docs', label: t.pDocs }, { id: 'small', label: t.pSmall },
    { id: 'bag', label: t.pBag }, { id: 'keys', label: t.pKeys },
  ];
  return (
    <>
      <View style={s.card}>
        <Text style={s.mini}>{t.from}</Text>
        <Chips items={cities} value={from} onPick={setFrom} />
        <Text style={[s.mini, { marginTop: 10 }]}>{t.to}</Text>
        <Chips items={cities} value={to} onPick={setTo} />
      </View>
      <View style={s.card}>
        <Text style={s.mini}>{t.parcelSize}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {sizes.map((sz) => (
            <TouchableOpacity key={sz.id} onPress={() => setSize(sz.id)}
              style={[s.sizeBtn, size === sz.id && s.sizeBtnOn]}>
              <Text style={[s.sizeTxt, size === sz.id && { color: C.primary }]}>{sz.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={s.card}>
        <Text style={s.mini}>{t.receiverPhone}</Text>
        <TextInput style={[s.input, { marginTop: 8 }]} value={rphone} onChangeText={setRphone}
          placeholder="+992 XXX XXX XXX" placeholderTextColor={C.gray} keyboardType="phone-pad" />
        <TextInput style={[s.input, { marginTop: 8 }]} value={comment} onChangeText={setComment}
          placeholder={t.parcelComment} placeholderTextColor={C.gray} />
      </View>
      <Btn title={t.findCourier} onPress={() => setSent(true)} color={C.accent} />
      {sent && (
        <>
          <View style={s.ok}><Text style={s.okTxt}>✅ {t.parcelSent}</Text></View>
          <Text style={[s.section, { marginTop: 14 }]}>{t.couriersFound}</Text>
          {RIDES.slice(0, 2).map((r) => (
            <View key={r.id} style={s.card}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={s.rideName}>{r.name}</Text>
                  {r.verified && <Text style={s.verifiedBadge}>  ✅</Text>}
                </View>
                <Text style={s.ridePrice}>~30 ТЈ</Text>
              </View>
              <Text style={s.routeMeta}>{r.time} · 🚗 {r.car}</Text>
              <View style={s.smallChat}><Text style={{ fontSize: 12, color: C.primary, fontWeight: '700' }}>📦 {t.takeParcel}</Text></View>
            </View>
          ))}
        </>
      )}
    </>
  );
}

function Nav({ tab, setTab, t }) {
  const items = [
    { id: 'home', icon: '🏠', label: t.navHome },
    { id: 'search', icon: '🔍', label: t.navSearch },
    { id: 'intl', icon: '🌍', label: t.navIntl },
    { id: 'trips', icon: '🎫', label: t.navTrips },
    { id: 'profile', icon: '👤', label: t.navProfile },
  ];
  return (
    <View style={s.nav}>
      {items.map((it) => (
        <TouchableOpacity key={it.id} style={s.navItem} onPress={() => setTab(it.id)}>
          <Text style={{ fontSize: 19, opacity: tab === it.id ? 1 : 0.5 }}>{it.icon}</Text>
          <Text style={[s.navLabel, { color: tab === it.id ? C.primary : C.gray }]}>{it.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Login({ go, onLogin, t, lang, setLang }) {
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  return (
    <View style={s.flex}>
      <View style={s.hero}>
        <View style={{ position: 'absolute', top: 16, right: 16 }}><LangToggle lang={lang} setLang={setLang} /></View>
        <Text style={s.logo}>RAAH</Text>
        <Text style={s.logoSub}>{t.welcome}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Field label={t.phone} value={phone} onChangeText={setPhone} placeholder="+992 XXX XXX XXX" keyboardType="phone-pad" />
        <Field label={t.password} value={pass} onChangeText={setPass} placeholder="••••••••" secureTextEntry />
        <Btn title={t.login} onPress={onLogin} />
        <TouchableOpacity onPress={() => go('reg')} style={{ marginTop: 16, alignItems: 'center' }}>
          <Text style={{ color: C.gray, fontSize: 13 }}>{t.noAccount}<Text style={{ color: C.primary, fontWeight: '700' }}>{t.register}</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Register({ go, onLogin, t }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [type, setType] = useState('both');
  const types = [{ id: 'passenger', label: t.passenger }, { id: 'driver', label: t.driver }, { id: 'both', label: t.both }];
  return (
    <View style={s.flex}>
      <View style={s.head}>
        <TouchableOpacity onPress={() => go('login')}><Text style={s.back}>←</Text></TouchableOpacity>
        <Text style={s.headTitle}>{t.regTitle}</Text>
        <Text style={s.headSub}>{t.regSub}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Field label={t.name} value={name} onChangeText={setName} placeholder={t.namePh} />
        <Field label={t.phone} value={phone} onChangeText={setPhone} placeholder="+992 XXX XXX XXX" keyboardType="phone-pad" />
        <Field label={t.password} value={pass} onChangeText={setPass} placeholder={t.passPh} secureTextEntry />
        <Text style={s.label}>{t.iWantBe}</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 18 }}>
          {types.map((ty) => (
            <TouchableOpacity key={ty.id} onPress={() => setType(ty.id)} style={[s.typeBtn, type === ty.id && s.typeBtnOn]}>
              <Text style={[s.typeTxt, type === ty.id && { color: C.primary }]}>{ty.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Btn title={t.regBtn} onPress={onLogin} />
      </ScrollView>
    </View>
  );
}

function Home({ setTab, openRide, t, lang, setLang }) {
  return (
    <View style={s.flex}>
      <View style={s.head}>
        <View style={{ position: 'absolute', top: 16, right: 16 }}><LangToggle lang={lang} setLang={setLang} /></View>
        <Text style={s.hiSmall}>{t.hi}</Text>
        <Text style={s.hiName}>Ахад 👋</Text>
        <TouchableOpacity style={s.searchBar} onPress={() => setTab('search')}>
          <Text style={{ color: 'rgba(255,255,255,0.8)' }}>{t.whereGo}</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        <View style={s.tjBanner}>
          <Text style={s.tjBannerFlag}>🇹🇯</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.tjBannerTitle}>Поездки по Таджикистану</Text>
            <Text style={s.tjBannerSub}>Худжанд · Душанбе · Бохтар · Куляб · Хорог</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
          <TouchableOpacity style={s.quickCard} onPress={() => setTab('intl')}>
            <Text style={{ fontSize: 26 }}>🌍</Text>
            <Text style={s.quickTxt}>{t.navIntl}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickCard} onPress={() => setTab('search')}>
            <Text style={{ fontSize: 26 }}>📦</Text>
            <Text style={s.quickTxt}>{t.parcels}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.section}>{t.popular}</Text>
        {[{ from: 'Худжанд', to: 'Душанбе', price: '50 ТЈ', time: '5 ч', seats: 3 },
          { from: 'Душанбе', to: 'Бохтар', price: '35 ТЈ', time: '2.5 ч', seats: 2 },
          { from: 'Исфара', to: 'Коканд', price: '120 ТЈ', time: '2.5 ч', seats: 3 }].map((r, i) => (
          <TouchableOpacity key={i} style={s.routeCard} onPress={() => setTab('search')}>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={s.routeCity}>{r.from}</Text><Text style={{ color: C.primary }}>  →  </Text><Text style={s.routeCity}>{r.to}</Text>
              </View>
              <Text style={s.routeMeta}>⏱ {r.time} · 💺 {r.seats} {t.seats}</Text>
            </View>
            <Text style={s.routePrice}>{r.price}</Text>
          </TouchableOpacity>
        ))}
        <Text style={[s.section, { marginTop: 10 }]}>{t.nearest}</Text>
        <TouchableOpacity style={s.upcoming} onPress={() => openRide(RIDES[0])}>
          <View style={{ flex: 1 }}>
            <Text style={s.upTitle}>Худжанд → Душанбе</Text>
            <Text style={s.upMeta}>{t.today} · 08:00 · Бахтиёр Р.</Text>
          </View>
          <View style={s.badge}><Text style={s.badgeTxt}>{t.confirmed}</Text></View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Search({ openRide, t }) {
  const [mode, setMode] = useState('people');
  const [from, setFrom] = useState('Худжанд');
  const [to, setTo] = useState('Душанбе');
  const [res, setRes] = useState([]);
  const [done, setDone] = useState(false);
  const [sort, setSort] = useState('all');

  const runSearch = (sortKey) => {
    let list = [...RIDES];
    if (sortKey === 'cheap') list.sort((a, b) => a.price - b.price);
    if (sortKey === 'early') list.sort((a, b) => a.time.localeCompare(b.time));
    if (sortKey === 'rating') list.sort((a, b) => b.rating - a.rating);
    setRes(list); setDone(true);
  };

  const sorts = [
    { id: 'all', label: t.allF }, { id: 'cheap', label: t.cheapest },
    { id: 'early', label: t.earliest }, { id: 'rating', label: t.topRated },
  ];

  return (
    <View style={s.flex}>
      <View style={s.head}><Text style={s.headTitle}>{t.findRide}</Text></View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        <ModeToggle mode={mode} setMode={setMode} t={t} />
        {mode === 'people' ? (
          <>
            <View style={s.card}>
              <Text style={s.mini}>{t.from}</Text>
              <Chips items={CITIES} value={from} onPick={setFrom} />
              <Text style={[s.mini, { marginTop: 10 }]}>{t.to}</Text>
              <Chips items={CITIES} value={to} onPick={setTo} />
              <Btn title={t.findBtn} onPress={() => runSearch(sort)} color={C.accent} />
            </View>
            {done && (
              <>
                <Text style={[s.mini, { marginTop: 14, marginBottom: 8 }]}>{t.sortBy}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 6 }}>
                  {sorts.map((so) => (
                    <TouchableOpacity key={so.id} onPress={() => { setSort(so.id); runSearch(so.id); }}
                      style={[s.sortChip, sort === so.id && s.sortChipOn]}>
                      <Text style={[s.sortTxt, sort === so.id && { color: C.white }]}>{so.label}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
                <Text style={[s.section, { marginTop: 8 }]}>{from} → {to} · {res.length} {t.rides}</Text>
              </>
            )}
            {res.map((r) => <RideCard key={r.id} r={r} t={t} onPress={() => openRide(r)} />)}
          </>
        ) : (
          <ParcelForm cities={CITIES} t={t} />
        )}
      </ScrollView>
    </View>
  );
}

function Intl({ openRide, t }) {
  const [mode, setMode] = useState('people');
  const [country, setCountry] = useState('uz');
  const cities = country === 'uz' ? UZ_CITIES : RU_CITIES;
  const rides = country === 'uz' ? INTL_RIDES : RU_RIDES;
  const [from, setFrom] = useState('Худжанд');
  const [to, setTo] = useState('Коканд');
  const [res, setRes] = useState([]);
  const [done, setDone] = useState(false);

  const pickCountry = (cc) => {
    setCountry(cc);
    if (cc === 'uz') { setFrom('Худжанд'); setTo('Коканд'); }
    else { setFrom('Душанбе'); setTo('Москва'); }
    setRes([]); setDone(false);
  };

  return (
    <View style={s.flex}>
      <View style={s.head}>
        <Text style={s.headTitle}>{t.intlTitle}</Text>
        <Text style={s.headSub}>{t.intlSub}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        <View style={s.countryRow}>
          <TouchableOpacity style={[s.countryBtn, country === 'uz' && s.countryBtnOn]} onPress={() => pickCountry('uz')}>
            <Text style={{ fontSize: 22 }}>🇺🇿</Text>
            <Text style={[s.countryTxt, country === 'uz' && { color: C.primary }]}>Узбекистан</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.countryBtn, country === 'ru' && s.countryBtnOn]} onPress={() => pickCountry('ru')}>
            <Text style={{ fontSize: 22 }}>🇷🇺</Text>
            <Text style={[s.countryTxt, country === 'ru' && { color: C.primary }]}>Россия</Text>
          </TouchableOpacity>
        </View>

        <ModeToggle mode={mode} setMode={setMode} t={t} />

        {mode === 'people' ? (
          <>
            <View style={s.card}>
              <Text style={s.mini}>{t.from}</Text>
              <Chips items={cities} value={from} onPick={setFrom} />
              <Text style={[s.mini, { marginTop: 10 }]}>{t.to}</Text>
              <Chips items={cities} value={to} onPick={setTo} />
              <Btn title={t.findBtn} onPress={() => { setRes(rides); setDone(true); }} color={C.accent} />
            </View>
            <View style={s.safetyNote}>
              <Text style={{ fontSize: 11, color: C.accentDark, fontWeight: '700' }}>🛡️ {t.verified} · {t.shareTrip}</Text>
            </View>
            {done && <Text style={[s.section, { marginTop: 14 }]}>{from} → {to} · {res.length} {t.rides}</Text>}
            {res.map((r) => <RideCard key={r.id} r={r} t={t} onPress={() => openRide(r)} />)}
          </>
        ) : (
          <ParcelForm cities={cities} t={t} />
        )}
      </ScrollView>
    </View>
  );
}

function Detail({ ride, onBack, onBook, openChat, openReviews, t }) {
  if (!ride) return null;
  const [shared, setShared] = useState(false);
  return (
    <View style={s.flex}>
      <View style={s.head}>
        <TouchableOpacity onPress={onBack}><Text style={s.back}>←</Text></TouchableOpacity>
        <Text style={s.headTitle}>{t.detail}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <View style={s.avatarBig}><Text style={{ fontSize: 24 }}>👤</Text></View>
          <View style={{ marginLeft: 12, flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={s.detName}>{ride.name}</Text>
              {ride.verified && <Text style={{ marginLeft: 6, fontSize: 13 }}>✅</Text>}
            </View>
            <TouchableOpacity onPress={openReviews}>
              <Text style={s.detStars}>★★★★★ {ride.rating} · {ride.reviews} {t.reviews} ›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        {ride.verified && (
          <View style={s.verifiedRow}>
            <Text style={{ fontSize: 12, color: C.accentDark, fontWeight: '700' }}>{t.verified} — паспорт и права подтверждены</Text>
          </View>
        )}
        <View style={s.card}>
          <Text style={s.mini}>{t.route}</Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <View style={{ flex: 1 }}>
              <Text style={s.routeCity}>{ride.from}</Text>
              <Text style={s.routeMeta}>{t.departure}: {ride.time}</Text>
              <Text style={[s.routeCity, { marginTop: 14 }]}>{ride.to}</Text>
              <Text style={s.routeMeta}>{t.arrival}: ~{ride.arrive}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={s.bigPrice}>{ride.price} ТЈ</Text>
              <Text style={s.routeMeta}>{t.perSeat}</Text>
            </View>
          </View>
        </View>
        <View style={s.card}>
          <Text style={s.mini}>{t.car}</Text>
          <Text style={[s.routeCity, { marginTop: 6 }]}>🚗 {ride.car}</Text>
          <Text style={s.routeMeta}>💺 {ride.seats} {t.freeSeats}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
          <View style={s.opt}><Text style={s.optTxt}>{t.luggage}</Text></View>
          <View style={s.opt}><Text style={s.optTxt}>{t.pets}</Text></View>
        </View>

        <Text style={[s.mini, { marginBottom: 8 }]}>{t.safety}</Text>
        <TouchableOpacity style={s.safetyBtn} onPress={() => { setShared(true); }}>
          <Text style={s.safetyBtnTxt}>{shared ? '✅ ' + t.shareDone : t.shareTrip}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.sosBtn} onPress={() => Alert.alert('SOS', t.sosMsg)}>
          <Text style={s.sosTxt}>{t.sos}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.chatBtn} onPress={openChat}>
          <Text style={s.chatBtnTxt}>💬 {t.writeMsg}</Text>
        </TouchableOpacity>
        <Btn title={t.bookBtn} onPress={onBook} />
      </ScrollView>
    </View>
  );
}

function Chat({ ride, onBack, t }) {
  const [msgs, setMsgs] = useState(CHAT);
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    setMsgs([...msgs, { id: Date.now(), me: true, text: text.trim() }]);
    setText('');
  };
  return (
    <View style={s.flex}>
      <View style={[s.head, { flexDirection: 'row', alignItems: 'center', paddingBottom: 14 }]}>
        <TouchableOpacity onPress={onBack}><Text style={[s.back, { marginBottom: 0, marginRight: 12 }]}>←</Text></TouchableOpacity>
        <View style={s.avatarSm}><Text style={{ fontSize: 16 }}>👤</Text></View>
        <View style={{ marginLeft: 10 }}>
          <Text style={s.detName}>{ride ? ride.name : 'Водитель'}</Text>
          <Text style={{ fontSize: 10, color: C.accent }}>● {t.online}</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 12 }}>
        {msgs.map((m) => (
          <View key={m.id} style={{ flexDirection: 'row', justifyContent: m.me ? 'flex-end' : 'flex-start', marginBottom: 8 }}>
            <View style={[s.bubble, m.me ? s.bubbleMe : s.bubbleThem]}>
              <Text style={{ fontSize: 13, color: m.me ? C.white : C.dark }}>{m.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={s.chatInputRow}>
        <TextInput style={s.chatInput} value={text} onChangeText={setText} placeholder={t.typeMsg} placeholderTextColor={C.gray} />
        <TouchableOpacity style={s.sendBtn} onPress={send}><Text style={{ color: C.white, fontSize: 18 }}>➤</Text></TouchableOpacity>
      </View>
    </View>
  );
}

function Reviews({ ride, onBack, t }) {
  const [list, setList] = useState(REVIEWS);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [thanks, setThanks] = useState(false);
  const submit = () => {
    if (!text.trim()) return;
    setList([{ id: Date.now(), name: 'Вы', rating, text: text.trim(), date: 'Сейчас' }, ...list]);
    setText(''); setThanks(true);
  };
  return (
    <View style={s.flex}>
      <View style={s.head}>
        <TouchableOpacity onPress={onBack}><Text style={s.back}>←</Text></TouchableOpacity>
        <Text style={s.headTitle}>{t.reviewsTitle}</Text>
        <Text style={s.headSub}>{ride ? ride.name : ''} · ★ {ride ? ride.rating : ''}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        <View style={s.card}>
          <Text style={s.mini}>{t.yourRating}</Text>
          <View style={{ flexDirection: 'row', marginTop: 6, marginBottom: 10 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <TouchableOpacity key={n} onPress={() => setRating(n)}>
                <Text style={{ fontSize: 28, color: n <= rating ? C.gold : C.line }}>★</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput style={[s.input, { height: 70, textAlignVertical: 'top' }]} value={text} onChangeText={setText}
            placeholder={t.reviewPh} placeholderTextColor={C.gray} multiline />
          <Btn title={t.sendReview} onPress={submit} />
          {thanks && <View style={s.ok}><Text style={s.okTxt}>✅ {t.reviewThanks}</Text></View>}
        </View>
        {list.map((rv) => (
          <View key={rv.id} style={s.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={s.rideName}>{rv.name}</Text>
              <Text style={{ fontSize: 11, color: C.gray }}>{rv.date}</Text>
            </View>
            <Text style={{ color: C.gold, marginVertical: 4 }}>{'★'.repeat(rv.rating)}{'☆'.repeat(5 - rv.rating)}</Text>
            <Text style={{ fontSize: 13, color: C.dark }}>{rv.text}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function Trips({ openChat, t }) {
  const [tab, setTab] = useState('active');
  const list = tab === 'active' ? HISTORY_ACTIVE : HISTORY_DONE;
  return (
    <View style={s.flex}>
      <View style={s.head}><Text style={s.headTitle}>{t.historyTitle}</Text></View>
      <View style={s.tabsRow}>
        <TouchableOpacity style={[s.tabBtn, tab === 'active' && s.tabBtnOn]} onPress={() => setTab('active')}>
          <Text style={[s.tabTxt, tab === 'active' && { color: C.primary }]}>{t.tabActive}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.tabBtn, tab === 'done' && s.tabBtnOn]} onPress={() => setTab('done')}>
          <Text style={[s.tabTxt, tab === 'done' && { color: C.primary }]}>{t.tabDone}</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        {list.length === 0 && <Text style={{ textAlign: 'center', color: C.gray, marginTop: 40 }}>{t.noTrips}</Text>}
        {list.map((tr) => (
          <View key={tr.id} style={s.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={s.routeCity}>{tr.from}</Text><Text style={{ color: C.primary }}>  →  </Text><Text style={s.routeCity}>{tr.to}</Text>
              </View>
              <View style={[s.statusPill, { backgroundColor: tr.status === 'active' ? C.accent : C.line }]}>
                <Text style={{ fontSize: 10, fontWeight: '700', color: tr.status === 'active' ? C.dark : C.gray }}>
                  {tr.status === 'active' ? t.statusActive : t.statusDone}
                </Text>
              </View>
            </View>
            <Text style={s.routeMeta}>{tr.date} · {tr.driver}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
              <Text style={s.routePrice}>{tr.price} ТЈ</Text>
              {tr.status === 'active' && (
                <TouchableOpacity style={s.smallChat} onPress={openChat}>
                  <Text style={{ fontSize: 12, color: C.primary, fontWeight: '700' }}>💬 {t.chatTitle}</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function Profile({ onLogout, t }) {
  const menu = [
    { icon: '🚗', label: t.myTrips }, { icon: '💳', label: t.payments },
    { icon: '⭐', label: t.reviewsM }, { icon: '🔔', label: t.notifications },
    { icon: '⚙️', label: t.settings },
  ];
  return (
    <View style={s.flex}>
      <View style={[s.head, { alignItems: 'center' }]}>
        <View style={s.pAvatar}><Text style={{ fontSize: 30 }}>👤</Text></View>
        <Text style={s.pName}>Ахад Каримов</Text>
        <Text style={s.pPhone}>+992 987 654 321</Text>
        <View style={s.profVerified}><Text style={{ fontSize: 11, color: C.accentDark, fontWeight: '700' }}>{t.verified}</Text></View>
        <Text style={s.pStars}>★★★★★ 4.8 · 32 {t.trips}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 90 }}>
        <View style={s.statsRow}>
          {[{ v: '32', l: t.tripsStat }, { v: '4.8★', l: t.ratingStat }, { v: '156', l: t.paxStat }].map((st, i) => (
            <View key={i} style={[s.statCell, i < 2 && s.statBorder]}>
              <Text style={s.statVal}>{st.v}</Text><Text style={s.statLabel}>{st.l}</Text>
            </View>
          ))}
        </View>
        {menu.map((m, i) => (
          <TouchableOpacity key={i} style={s.menuRow}>
            <Text style={{ fontSize: 18 }}>{m.icon}</Text>
            <Text style={s.menuLabel}>{m.label}</Text><Text style={{ color: C.gray }}>›</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={s.menuRow} onPress={onLogout}>
          <Text style={{ fontSize: 18 }}>🚪</Text>
          <Text style={[s.menuLabel, { color: C.danger }]}>{t.logout}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default function App() {
  const [lang, setLang] = useState('ru');
  const [authed, setAuthed] = useState(false);
  const [authScreen, setAuthScreen] = useState('login');
  const [tab, setTab] = useState('home');
  const [ride, setRide] = useState(null);
  const [screen, setScreen] = useState('main');
  const t = T[lang];

  if (!authed) {
    return (
      <SafeAreaView style={s.root}>
        {authScreen === 'login'
          ? <Login go={setAuthScreen} onLogin={() => setAuthed(true)} t={t} lang={lang} setLang={setLang} />
          : <Register go={setAuthScreen} onLogin={() => setAuthed(true)} t={t} />}
      </SafeAreaView>
    );
  }

  const openRide = (r) => { setRide(r); setScreen('detail'); };

  if (screen === 'detail') {
    return (
      <SafeAreaView style={s.root}>
        <Detail ride={ride} t={t}
          onBack={() => setScreen('main')}
          onBook={() => { setScreen('main'); setTab('trips'); }}
          openChat={() => setScreen('chat')}
          openReviews={() => setScreen('reviews')} />
      </SafeAreaView>
    );
  }
  if (screen === 'chat') {
    return <SafeAreaView style={s.root}><Chat ride={ride} t={t} onBack={() => setScreen(ride ? 'detail' : 'main')} /></SafeAreaView>;
  }
  if (screen === 'reviews') {
    return <SafeAreaView style={s.root}><Reviews ride={ride} t={t} onBack={() => setScreen('detail')} /></SafeAreaView>;
  }

  return (
    <SafeAreaView style={s.root}>
      {tab === 'home' && <Home setTab={setTab} openRide={openRide} t={t} lang={lang} setLang={setLang} />}
      {tab === 'search' && <Search openRide={openRide} t={t} />}
      {tab === 'intl' && <Intl openRide={openRide} t={t} />}
      {tab === 'trips' && <Trips openChat={() => { setRide(null); setScreen('chat'); }} t={t} />}
      {tab === 'profile' && <Profile onLogout={() => setAuthed(false)} t={t} />}
      <Nav tab={tab} setTab={setTab} t={t} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, ...(Platform.OS === 'web' ? { minHeight: '100vh' } : {}) },
  flex: { flex: 1 },
  head: { backgroundColor: C.primary, paddingTop: 18, paddingBottom: 20, paddingHorizontal: 16 },
  headTitle: { fontSize: 20, fontWeight: '800', color: C.white },
  headSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  back: { color: C.white, fontSize: 22, marginBottom: 6 },
  hero: { backgroundColor: C.primaryDark, paddingTop: 50, paddingBottom: 30, alignItems: 'center' },
  logo: { fontSize: 40, fontWeight: '900', color: C.white, letterSpacing: 6 },
  logoSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  langWrap: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 2 },
  langBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },
  langOn: { backgroundColor: C.white },
  langTxt: { fontSize: 12, fontWeight: '800', color: 'rgba(255,255,255,0.8)' },
  langTxtOn: { color: C.primary },
  label: { fontSize: 11, fontWeight: '700', color: C.gray, marginBottom: 6, letterSpacing: 1 },
  mini: { fontSize: 11, fontWeight: '700', color: C.gray, letterSpacing: 1 },
  input: { height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: C.line, backgroundColor: C.white, paddingHorizontal: 14, fontSize: 14, color: C.dark },
  bigInput: { fontSize: 26, fontWeight: '900', color: C.primary, marginTop: 4, padding: 0 },
  btn: { height: 50, borderRadius: 14, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  btnTxt: { color: C.white, fontWeight: '800', fontSize: 14, letterSpacing: 0.5 },
  typeBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, borderWidth: 1.5, borderColor: C.line, alignItems: 'center', backgroundColor: C.white },
  typeBtnOn: { borderColor: C.primary, backgroundColor: '#F0E6FF' },
  typeTxt: { fontSize: 12, fontWeight: '700', color: C.gray },
  section: { fontSize: 14, fontWeight: '800', color: C.dark, marginBottom: 10 },
  card: { backgroundColor: C.white, borderRadius: 14, padding: 14, marginBottom: 10 },
  routeCard: { backgroundColor: C.white, borderRadius: 14, padding: 14, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  routeCity: { fontSize: 13, fontWeight: '700', color: C.dark },
  routeMeta: { fontSize: 11, color: C.gray, marginTop: 3 },
  routePrice: { fontSize: 16, fontWeight: '800', color: C.primary },
  upcoming: { backgroundColor: '#F0E6FF', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#D9C2FF' },
  upTitle: { fontSize: 13, fontWeight: '800', color: C.dark },
  upMeta: { fontSize: 11, color: C.gray, marginTop: 2 },
  badge: { backgroundColor: C.accent, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  badgeTxt: { fontSize: 10, fontWeight: '700', color: C.dark },
  hiSmall: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  hiName: { fontSize: 18, fontWeight: '800', color: C.white },
  searchBar: { marginTop: 14, height: 44, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', paddingHorizontal: 14 },
  quickCard: { flex: 1, backgroundColor: C.white, borderRadius: 14, padding: 16, alignItems: 'center', gap: 6 },
  quickTxt: { fontSize: 12, fontWeight: '700', color: C.dark },
  tjBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0E6FF', borderRadius: 14, padding: 14, marginBottom: 14, gap: 12, borderWidth: 1.5, borderColor: '#D9C2FF' },
  tjBannerFlag: { fontSize: 30 },
  tjBannerTitle: { fontSize: 14, fontWeight: '800', color: C.primaryDark },
  tjBannerSub: { fontSize: 11, color: C.gray, marginTop: 2 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: C.bg, marginRight: 8, borderWidth: 1, borderColor: C.line },
  chipOn: { backgroundColor: C.primary, borderColor: C.primary },
  chipTxt: { fontSize: 12, fontWeight: '600', color: C.gray },
  modeRow: { flexDirection: 'row', backgroundColor: C.white, borderRadius: 12, padding: 4, marginBottom: 12 },
  modeBtn: { flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center' },
  modeBtnOn: { backgroundColor: C.primary },
  modeTxt: { fontSize: 13, fontWeight: '700', color: C.gray },
  countryRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  countryBtn: { flex: 1, backgroundColor: C.white, borderRadius: 12, padding: 14, alignItems: 'center', gap: 4, borderWidth: 1.5, borderColor: C.line },
  countryBtnOn: { borderColor: C.primary, backgroundColor: '#F0E6FF' },
  countryTxt: { fontSize: 12, fontWeight: '700', color: C.gray },
  safetyNote: { backgroundColor: '#D6FBF0', borderRadius: 10, padding: 10, marginBottom: 12, alignItems: 'center' },
  sortChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: C.white, marginRight: 8, borderWidth: 1, borderColor: C.line },
  sortChipOn: { backgroundColor: C.primary, borderColor: C.primary },
  sortTxt: { fontSize: 12, fontWeight: '700', color: C.gray },
  sizeBtn: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1.5, borderColor: C.line, backgroundColor: C.white },
  sizeBtnOn: { borderColor: C.primary, backgroundColor: '#F0E6FF' },
  sizeTxt: { fontSize: 12, fontWeight: '700', color: C.gray },
  rideCard: { backgroundColor: C.white, borderRadius: 16, padding: 14, marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.primaryLight, alignItems: 'center', justifyContent: 'center' },
  avatarBig: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  avatarSm: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  rideName: { fontSize: 13, fontWeight: '700', color: C.dark },
  verifiedBadge: { fontSize: 11 },
  ridePrice: { fontSize: 16, fontWeight: '900', color: C.primary },
  rideStars: { fontSize: 11, color: C.gold, marginTop: 2 },
  rideCar: { fontSize: 11, color: C.gray, marginTop: 2 },
  timeRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.bg, borderRadius: 10, padding: 10, marginTop: 10 },
  timeBig: { fontSize: 14, fontWeight: '800', color: C.dark },
  timeSm: { fontSize: 9, color: C.gray },
  dash: { height: 1.5, backgroundColor: C.line, alignSelf: 'stretch', marginTop: 4 },
  seat: { backgroundColor: '#D6FBF0', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, marginLeft: 8 },
  seatTxt: { fontSize: 10, fontWeight: '700', color: C.accentDark },
  detName: { fontSize: 16, fontWeight: '800', color: C.white },
  detStars: { fontSize: 11, color: 'rgba(255,255,255,0.9)', marginTop: 2 },
  verifiedRow: { backgroundColor: '#D6FBF0', borderRadius: 10, padding: 10, marginBottom: 10 },
  bigPrice: { fontSize: 24, fontWeight: '900', color: C.primary },
  opt: { flex: 1, backgroundColor: C.white, borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 10 },
  optTxt: { fontSize: 12, fontWeight: '600', color: C.dark },
  safetyBtn: { height: 46, borderRadius: 12, backgroundColor: '#D6FBF0', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  safetyBtnTxt: { color: C.accentDark, fontWeight: '700', fontSize: 13 },
  sosBtn: { height: 46, borderRadius: 12, backgroundColor: '#FFE5E8', alignItems: 'center', justifyContent: 'center', marginBottom: 10, borderWidth: 1.5, borderColor: C.danger },
  sosTxt: { color: C.danger, fontWeight: '800', fontSize: 14 },
  chatBtn: { height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: C.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  chatBtnTxt: { color: C.primary, fontWeight: '700', fontSize: 13 },
  ok: { marginTop: 14, backgroundColor: '#D6FBF0', borderRadius: 12, padding: 14, alignItems: 'center' },
  okTxt: { color: C.accentDark, fontWeight: '700', fontSize: 13 },
  bubble: { maxWidth: '75%', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  bubbleMe: { backgroundColor: C.primary, borderBottomRightRadius: 4 },
  bubbleThem: { backgroundColor: C.white, borderBottomLeftRadius: 4 },
  chatInputRow: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.line },
  chatInput: { flex: 1, height: 40, borderRadius: 20, backgroundColor: C.bg, paddingHorizontal: 16, fontSize: 13, color: C.dark },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  tabsRow: { flexDirection: 'row', backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.line },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabBtnOn: { borderBottomColor: C.primary },
  tabTxt: { fontSize: 13, fontWeight: '700', color: C.gray },
  statusPill: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  smallChat: { backgroundColor: '#F0E6FF', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, marginTop: 8, alignSelf: 'flex-start' },
  pAvatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 10, borderWidth: 3, borderColor: C.accent },
  pName: { fontSize: 16, fontWeight: '800', color: C.white },
  pPhone: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  profVerified: { backgroundColor: '#D6FBF0', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3, marginTop: 6 },
  pStars: { fontSize: 11, color: C.gold, marginTop: 6 },
  statsRow: { flexDirection: 'row', backgroundColor: C.white, borderRadius: 14, marginBottom: 12 },
  statCell: { flex: 1, padding: 14, alignItems: 'center' },
  statBorder: { borderRightWidth: 1, borderRightColor: C.line },
  statVal: { fontSize: 16, fontWeight: '900', color: C.primary },
  statLabel: { fontSize: 9, color: C.gray, marginTop: 2 },
  menuRow: { height: 50, backgroundColor: C.white, borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 12, marginBottom: 8 },
  menuLabel: { flex: 1, fontSize: 13, fontWeight: '600', color: C.dark },
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 64, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.line, flexDirection: 'row', alignItems: 'center' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  navLabel: { fontSize: 8, fontWeight: '600' },
});
