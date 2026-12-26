# Rick and Morty App

[The Rick and Morty API](https://rickandmortyapi.com/) verilerini kullanarak geliştirilmiş, **React Native** ve **TypeScript** tabanlı mobil uygulama. Karakterleri, lokasyonları ve bölümleri listeleyebilir, arayabilir, filtreleyebilir ve detay sayfalarını inceleyebilirsiniz.

## Ekran Görüntüleri

![](./rickandmotyhy.gif)

## Özellikler

- **Karakterler (Characters)**
  - 2 sütunlu grid görünümü ve sayfalama (infinite scroll)
  - İsim bazlı arama
  - Durum (_Status_) ve cinsiyet (_Gender_) kriterlerine göre filtreleme ve filtre sıfırlama
  - Karakter detay ekranı (durum, tür, cinsiyet, köken, lokasyon, yer aldığı bölüm sayısı)
- **Lokasyonlar (Locations)**
  - Lokasyon listesi ve isim bazlı arama
  - Tür (_Type_) ve boyut (_Dimension_) kriterlerine göre filtreleme
  - Lokasyon detay ekranı ve lokasyonda yaşayan karakterlerin (_Notable Residents_) listelenmesi
- **Bölümler (Episodes)**
  - Bölüm listesi ve isim bazlı arama
  - Sezon bazlı filtreleme
  - Bölüm detay ekranı (yayın tarihi, bölüm kodu ve bölümde yer alan karakterler)
- **Ayarlar (Settings)**
  - Yüklü karakter, lokasyon ve bölüm sayılarının özet görünümü
  - Tüm ekranlardaki aktif arama/filtreleri tek dokunuşla sıfırlama ve verileri yenileme
  - The Rick and Morty API ve dokümantasyon bağlantıları ile uygulama sürüm/teknoloji bilgileri
- **Navigasyon**
  - Alt sekme menüsü (Bottom Tab Navigator) ve detay/filtre sayfaları için Native Stack Navigator

## Kullanılan Teknolojiler

| Kategori       | Teknoloji                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------- |
| Framework      | React Native `0.87.1`, React `19.2.3`                                                         |
| Dil            | TypeScript `6.0.3`                                                                            |
| Durum Yönetimi | Redux Toolkit (`@reduxjs/toolkit`), React Redux                                               |
| Navigasyon     | `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack` |
| Ağ / HTTP      | Axios                                                                                         |
| İkonlar & SVG  | `iconsax-react-nativejs`, `react-native-svg`                                                  |
| API            | [The Rick and Morty API](https://rickandmortyapi.com/api)                                     |

## Proje Yapısı

```text
src/
├── assets/          # Görseller
├── components/      # Yeniden kullanılabilir UI ve kart bileşenleri
│   ├── characters/
│   ├── episodes/
│   ├── locations/
│   ├── navigaton/
│   └── ui/          # Avatar, Button, Row, SearchBar, Spinner
├── model/           # TypeScript arayüzleri ve state modelleri
│   ├── data/
│   └── ui/
├── navigation/      # Root Stack ve Bottom Tab navigasyon tanımları
├── screens/         # Uygulama ekranları (liste, detay ve filtre ekranları)
│   ├── characters/
│   ├── episodes/
│   ├── locations/
│   └── settings/
├── service/         # Axios istemcisi, HTTP yardımcıları ve endpoint tanımları
├── store/           # Redux store, slice'lar ve async thunk aksiyonları
│   ├── actions/
│   └── slices/
├── styles/          # Ortak ekran stilleri
├── theme/           # Renk paleti
└── utils/           # Route adları ve sabitler
```

## Kurulum ve Çalıştırma

### Gereksinimler

- **Node.js** `>= 22.11.0`
- **npm** veya **Yarn**
- **iOS için:** macOS, Xcode ve CocoaPods (`bundle`)
- **Android için:** Android Studio, Android SDK ve Emülatör (veya fiziksel cihaz)

React Native geliştirme ortamınız hazır değilse resmi [Environment Setup](https://reactnative.dev/docs/set-up-your-environment) rehberini takip edebilirsiniz.

### 1. Projeyi Klonlayın ve Bağımlılıkları Yükleyin

```bash
git clone https://github.com/<kullanici-adin>/RickAndMorty.git
cd RickAndMorty
npm install
```

### 2. iOS Bağımlılıklarını Kurun (Yalnızca macOS / iOS)

```bash
bundle install
cd ios && bundle exec pod install && cd ..
```

### 3. Metro Sunucusunu Başlatın

```bash
npm start
```

### 4. Uygulamayı Çalıştırın

Yeni bir terminal sekmesinde hedef platformu başlatın:

```bash
# Android
npm run android

# iOS
npm run ios
```

## Kullanılabilir Komutlar

| Komut             | Açıklama                                                   |
| ----------------- | ---------------------------------------------------------- |
| `npm start`       | Metro geliştirme sunucusunu başlatır                       |
| `npm run android` | Uygulamayı Android emülatör/cihazında derler ve çalıştırır |
| `npm run ios`     | Uygulamayı iOS simülatör/cihazında derler ve çalıştırır    |
| `npm run lint`    | ESLint ile kod kontrolü yapar                              |
| `npm test`        | Jest testlerini çalıştırır                                 |

## API Kaynağı

Bu projedeki tüm karakter, lokasyon ve bölüm verileri ücretsiz ve açık kaynaklı [The Rick and Morty API](https://rickandmortyapi.com/) üzerinden sağlanmaktadır.

## Lisans

Bu proje eğitim ve portföy amaçlı geliştirilmiştir.
