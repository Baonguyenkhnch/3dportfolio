# Hướng dẫn tích hợp API thật

## 🌤️ Weather API - OpenWeatherMap

### Bước 1: Đăng ký API Key
1. Truy cập: https://openweathermap.org/api
2. Đăng ký tài khoản miễn phí
3. Lấy API key từ dashboard

### Bước 2: Cập nhật code
Trong file `src/components/weather-widget.tsx`, thay thế:

```typescript
// Thay dòng này:
const API_KEY = 'YOUR_API_KEY_HERE';

// Bằng API key thật của bạn:
const API_KEY = 'your_actual_api_key_here';

// Bỏ comment các dòng này:
const response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}&units=metric`
);
const data = await response.json();

// Và thay thế mockWeather bằng:
const realWeather: WeatherData = {
  temp: Math.round(data.main.temp),
  condition: data.weather[0].main,
  humidity: data.main.humidity,
  wind: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
  city: data.name,
  country: data.sys.country
};
```

## 💰 Currency API - ExchangeRate-API

### Bước 1: Sử dụng API miễn phí
API này không cần đăng ký: https://exchangerate-api.com/

### Bước 2: Cập nhật code
Trong file `src/components/currency-widget.tsx`, thay thế:

```typescript
// Bỏ comment và sử dụng:
const response = await fetch(`https://api.exchangerate-api.com/v4/latest/VND`);
const data = await response.json();

// Thay thế mockRates bằng:
const realRates = data.rates;
```

## 🔧 Environment Variables (Tùy chọn)

Tạo file `.env` trong thư mục gốc:

```env
VITE_WEATHER_API_KEY=your_weather_api_key_here
VITE_CURRENCY_API_URL=https://api.exchangerate-api.com/v4/latest/VND
```

Sau đó sử dụng trong code:
```typescript
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
```

## 📝 Lưu ý

1. **Rate Limits**: API miễn phí có giới hạn số lần gọi
2. **Error Handling**: Đã có sẵn try-catch để xử lý lỗi
3. **Fallback**: Nếu API lỗi, sẽ hiển thị mock data
4. **Caching**: Có thể thêm localStorage để cache dữ liệu

## 🚀 Tính năng nâng cao

- Auto refresh mỗi 5 phút
- Lưu lựa chọn người dùng vào localStorage
- Thêm animation loading
- Thêm error retry mechanism

