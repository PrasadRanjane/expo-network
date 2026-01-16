import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface ConnectionIndicatorProps {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  connectionType: string;
}

export const ConnectionIndicator: React.FC<ConnectionIndicatorProps> = ({
  isConnected,
  isInternetReachable,
  connectionType,
}) => {
  const pulseAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (isConnected) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isConnected]);

  const getConnectionIcon = () => {
    if (!isConnected) return 'wifi-off';
    switch (connectionType) {
      case 'wifi':
        return 'wifi';
      case 'cellular':
        return 'signal-cellular-alt';
      case 'ethernet':
        return 'cable';
      case 'bluetooth':
        return 'bluetooth';
      default:
        return 'network-check';
    }
  };

  const getConnectionColor = () => {
    if (!isConnected) return Colors.disconnected;
    if (isInternetReachable === false) return Colors.warning;
    switch (connectionType) {
      case 'wifi':
        return Colors.wifi;
      case 'cellular':
        return Colors.cellular;
      case 'ethernet':
        return Colors.ethernet;
      default:
        return Colors.connected;
    }
  };

  const getStatusText = () => {
    if (!isConnected) return 'Disconnected';
    if (isInternetReachable === false) return 'Connected (No Internet)';
    return 'Connected';
  };

  const connectionColor = getConnectionColor();

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.iconContainer,
          {
            backgroundColor: `${connectionColor}20`,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <MaterialIcons name={getConnectionIcon() as any} size={48} color={connectionColor} />
      </Animated.View>
      <Text style={styles.statusText}>{getStatusText()}</Text>
      <Text style={styles.typeText}>
        {connectionType ? connectionType.toUpperCase() : 'UNKNOWN'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  statusText: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 8,
  },
  typeText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    letterSpacing: 2,
  },
});
