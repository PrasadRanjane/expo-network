# Network Information Snack

A comprehensive Expo Snack showcasing network connectivity information using `@react-native-community/netinfo`.

## 📱 Features

- **Real-time Network Monitoring**: Monitor connection status and network type changes
- **Connection Status Indicator**: Visual indicator showing current connection state
- **Network Quality Display**: Signal strength visualization with quality metrics
- **Detailed Network Information**: 
  - Connection type (WiFi, Cellular, Ethernet, etc.)
  - IP address detection
  - WiFi SSID and BSSID
  - Signal strength and frequency
  - Cellular generation and carrier information
- **Internet Reachability**: Check if device can reach the internet
- **Metered Connection Detection**: Identify if connection is metered (data charges apply)

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Run

```bash
npx expo start
```

## 📚 Usage

### Basic Network State

```typescript
import NetInfo from '@react-native-community/netinfo';

// Get current network state
const state = await NetInfo.fetch();
console.log('Connection:', state.isConnected);
console.log('Type:', state.type);
```

### Subscribe to Changes

```typescript
const unsubscribe = NetInfo.addEventListener((state) => {
  console.log('Connection changed:', state.isConnected);
  console.log('Type:', state.type);
});

// Don't forget to unsubscribe
unsubscribe();
```

### Check Internet Reachability

```typescript
const state = await NetInfo.fetch();
if (state.isInternetReachable) {
  // Device can reach the internet
}
```

## 🎯 Use Cases

1. **Network-Aware Features**: Adjust app behavior based on connection type
   - Disable auto-play videos on cellular networks
   - Reduce image quality on slow connections
   - Enable offline mode when disconnected

2. **Data Usage Optimization**: Detect metered connections
   - Warn users before downloading large files
   - Disable background sync on cellular
   - Show data usage warnings

3. **Offline Detection**: Handle offline scenarios
   - Show offline banner when connection is lost
   - Queue actions for when connection is restored
   - Cache critical data for offline use

4. **Network Quality Adaptation**: Adjust based on signal strength
   - Reduce video quality on poor connections
   - Increase timeout values for slow networks
   - Show connection quality indicator

## 📦 Dependencies

- `@react-native-community/netinfo`: Network information API
- `@expo/vector-icons`: Icon library
- `expo`: Expo SDK

## 🔧 Components

### ConnectionIndicator
Visual indicator showing connection status with animated pulse effect.

### NetworkQuality
Displays network quality with signal strength bars and quality metrics.

### InfoCard
Reusable card component for displaying network information.

### InfoSection
Section wrapper for grouping related information cards.

## 📝 Network Types

- `wifi`: WiFi connection
- `cellular`: Cellular data connection
- `ethernet`: Wired Ethernet connection
- `bluetooth`: Bluetooth connection
- `vpn`: VPN connection
- `none`: No connection
- `unknown`: Unknown connection type

## ⚠️ Platform Notes

- **iOS**: Full support for all network types and details
- **Android**: Full support with additional cellular information
- **Web**: Limited support, some features may not be available

## 🎨 Customization

The app uses a dark theme with network-inspired colors. You can customize colors in `constants/Colors.ts`:

```typescript
export const Colors = {
  connected: '#10b981',
  disconnected: '#ef4444',
  wifi: '#3b82f6',
  cellular: '#8b5cf6',
  // ... more colors
};
```

## 📖 Documentation

- [NetInfo Documentation](https://github.com/react-native-netinfo/react-native-netinfo)
- [Expo Documentation](https://docs.expo.dev/)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT
