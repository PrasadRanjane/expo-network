import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface NetworkQualityProps {
  strength: number | null;
  isExpensive: boolean | null;
  isInternetReachable: boolean | null;
}

export const NetworkQuality: React.FC<NetworkQualityProps> = ({
  strength,
  isExpensive,
  isInternetReachable,
}) => {
  const getQualityLevel = () => {
    if (strength === null) return 'Unknown';
    if (strength >= 0.75) return 'Excellent';
    if (strength >= 0.5) return 'Good';
    if (strength >= 0.25) return 'Fair';
    return 'Poor';
  };

  const getQualityColor = () => {
    if (strength === null) return Colors.unknown;
    if (strength >= 0.75) return Colors.success;
    if (strength >= 0.5) return Colors.info;
    if (strength >= 0.25) return Colors.warning;
    return Colors.error;
  };

  const renderSignalBars = () => {
    if (strength === null) {
      return (
        <View style={styles.barsContainer}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={[styles.bar, styles.barInactive]} />
          ))}
        </View>
      );
    }

    const activeBars = Math.ceil(strength * 4);

    return (
      <View style={styles.barsContainer}>
        {[1, 2, 3, 4].map((i) => (
          <View
            key={i}
            style={[
              styles.bar,
              i <= activeBars
                ? { backgroundColor: getQualityColor() }
                : styles.barInactive,
              { height: i * 8 },
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="signal-cellular-alt" size={24} color={getQualityColor()} />
        <Text style={styles.title}>Network Quality</Text>
      </View>
      <View style={styles.content}>
        {renderSignalBars()}
        <View style={styles.info}>
          <Text style={[styles.qualityText, { color: getQualityColor() }]}>
            {getQualityLevel()}
          </Text>
          {strength !== null && (
            <Text style={styles.strengthText}>{(strength * 100).toFixed(0)}%</Text>
          )}
        </View>
        <View style={styles.flags}>
          {isExpensive && (
            <View style={styles.flag}>
              <MaterialIcons name="attach-money" size={16} color={Colors.warning} />
              <Text style={styles.flagText}>Metered</Text>
            </View>
          )}
          {isInternetReachable === false && (
            <View style={styles.flag}>
              <MaterialIcons name="warning" size={16} color={Colors.error} />
              <Text style={styles.flagText}>No Internet</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  content: {
    alignItems: 'center',
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 40,
    marginBottom: 16,
  },
  bar: {
    width: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
  },
  barInactive: {
    backgroundColor: Colors.border,
    opacity: 0.3,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  qualityText: {
    fontSize: 18,
    fontWeight: '700',
  },
  strengthText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  flags: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  flag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  flagText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
