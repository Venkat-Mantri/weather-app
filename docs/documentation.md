# Weather App – Technical Documentation

## 1. Objective

To build a modern weather application that retrieves real-time weather data using a public API.

---

## 2. Application Flow

1. User enters city name.
2. JavaScript validates input.
3. Fetch request is sent to OpenWeatherMap API.
4. JSON response is parsed.
5. Weather details are displayed dynamically.
6. Errors are handled gracefully.

---

## 3. Key Functionalities

### API Integration
Uses async/await to fetch weather data.

### Error Handling
Handles:
- Empty input
- Invalid city
- Network errors

### Loading Indicator
Spinner shown while waiting for API response.

---

## 4. UI Design

- Animated gradient background
- Glassmorphism weather card
- Responsive layout
- Clean typography

---

## 5. Limitations

- Requires internet connection
- API key must be valid
- No forecast feature (current weather only)

---

## 6. Conclusion

This project demonstrates API integration, asynchronous JavaScript, responsive design, and structured frontend development.