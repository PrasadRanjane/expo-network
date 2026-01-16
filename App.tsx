import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  StatusBar,
  Platform,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import NetInfo, { NetInfoState, NetInfoStateType } from '@react-native-community/netinfo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { InfoCard } from './components/InfoCard';
import { InfoSection } from './components/InfoSection';
import { ConnectionIndicator } from './components/ConnectionIndicator';
import { NetworkQuality } from './components/NetworkQuality';
import { Colors } from './constants/Colors';

export default function App() {
  const [networkState, setNetworkState] = useState<NetInfoState | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [ipAddress, setIpAddress] = useState<string | null>(null);

  useEffect(() => {
    // Fetch initial network state
    const fetchNetworkState = async () => {
      const state = await NetInfo.fetch();
      setNetworkState(state);
      if (state.details && 'ipAddress' in state.details) {
        setIpAddress(state.details.ipAddress);
      }
    };

    fetchNetworkState();

    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetworkState(state);
      if (state.details && 'ipAddress' in state.details) {
        setIpAddress(state.details.ipAddress);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    const state = await NetInfo.fetch();
    setNetworkState(state);
    if (state.details && 'ipAddress' in state.details) {
      setIpAddress(state.details.ipAddress);
    }
    setTimeout(() => setRefreshing(false), 500);
  };

  const getConnectionTypeIcon = (type: NetInfoStateType) => {
    switch (type) {
      case 'wifi':
        return 'wifi';
      case 'cellular':
        return 'signal-cellular-alt';
      case 'ethernet':
        return 'cable';
      case 'bluetooth':
        return 'bluetooth';
      case 'vpn':
        return 'vpn-key';
      case 'none':
        return 'wifi-off';
      default:
        return 'network-check';
    }
  };

  const getConnectionTypeColor = (type: NetInfoStateType) => {
    switch (type) {
      case 'wifi':
        return Colors.wifi;
      case 'cellular':
        return Colors.cellular;
      case 'ethernet':
        return Colors.ethernet;
      case 'bluetooth':
        return Colors.secondary;
      case 'vpn':
        return Colors.accent;
      case 'none':
        return Colors.disconnected;
      default:
        return Colors.unknown;
    }
  };

  if (!networkState) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialIcons name="network-check" size={48} color={Colors.primary} />
        <Text style={styles.loadingText}>Loading network information...</Text>
      </View>
    );
  }

  const isConnected = networkState.isConnected ?? false;
  const isInternetReachable = networkState.isInternetReachable;
  const connectionType = networkState.type;
  const details = networkState.details;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <MaterialIcons name="network-check" size={32} color={Colors.primary} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Network Information</Text>
            <Text style={styles.headerSubtitle}>Connection & Status Details</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <MaterialIcons name="refresh" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
        }
      >
        {/* Connection Status Indicator */}
        <ConnectionIndicator
          isConnected={isConnected}
          isInternetReachable={isInternetReachable}
          connectionType={connectionType}
        />

        {/* Network Quality */}
        {isConnected && details && 'strength' in details && (
          <NetworkQuality
            strength={details.strength ?? null}
            isExpensive={networkState.isExpensive ?? null}
            isInternetReachable={isInternetReachable}
          />
        )}

        {/* Connection Information */}
        <InfoSection
          title="Connection Information"
          icon="settings-ethernet"
          iconColor={Colors.primary}
        >
          <InfoCard
            label="Connection Status"
            value={isConnected ? 'Connected' : 'Disconnected'}
            icon={isConnected ? 'check-circle' : 'cancel'}
            iconColor={isConnected ? Colors.connected : Colors.disconnected}
          />
          <InfoCard
            label="Connection Type"
            value={connectionType.charAt(0).toUpperCase() + connectionType.slice(1)}
            icon={getConnectionTypeIcon(connectionType)}
            iconColor={getConnectionTypeColor(connectionType)}
          />
          <InfoCard
            label="Internet Reachable"
            value={isInternetReachable}
            icon={isInternetReachable ? 'cloud-done' : 'cloud-off'}
            iconColor={isInternetReachable ? Colors.connected : Colors.warning}
          />
          <InfoCard
            label="Metered Connection"
            value={networkState.isExpensive ?? false}
            icon={networkState.isExpensive ? 'attach-money' : 'money-off'}
            iconColor={networkState.isExpensive ? Colors.warning : Colors.success}
          />
        </InfoSection>

        {/* Network Details */}
        {details && (
          <InfoSection title="Network Details" icon="info" iconColor={Colors.info}>
            {ipAddress && (
              <InfoCard
                label="IP Address"
                value={ipAddress}
                icon="dns"
                iconColor={Colors.info}
                copyable
              />
            )}
            {'ssid' in details && details.ssid && (
              <InfoCard
                label="WiFi SSID"
                value={details.ssid}
                icon="wifi"
                iconColor={Colors.wifi}
                copyable
              />
            )}
            {'bssid' in details && details.bssid && (
              <InfoCard
                label="BSSID"
                value={details.bssid}
                icon="router"
                iconColor={Colors.wifi}
                copyable
              />
            )}
            {'strength' in details && details.strength !== null && (
              <InfoCard
                label="Signal Strength"
                value={`${((details.strength ?? 0) * 100).toFixed(0)}%`}
                icon="signal-cellular-alt"
                iconColor={Colors.info}
              />
            )}
            {'frequency' in details && details.frequency && (
              <InfoCard
                label="Frequency"
                value={`${details.frequency} MHz`}
                icon="tune"
                iconColor={Colors.info}
              />
            )}
            {'cellularGeneration' in details && details.cellularGeneration && (
              <InfoCard
                label="Cellular Generation"
                value={details.cellularGeneration}
                icon="signal-cellular-alt"
                iconColor={Colors.cellular}
              />
            )}
            {'carrier' in details && details.carrier && (
              <InfoCard
                label="Carrier"
                value={details.carrier}
                icon="phone-android"
                iconColor={Colors.cellular}
              />
            )}
          </InfoSection>
        )}

        {/* Use Cases */}
        <View style={styles.useCasesContainer}>
          <View style={styles.useCasesHeader}>
            <MaterialIcons name="lightbulb" size={24} color={Colors.warning} />
            <Text style={styles.useCasesTitle}>Use Cases</Text>
          </View>
          <View style={styles.useCasesList}>
            <View style={styles.useCaseItem}>
              <MaterialIcons name="cloud-download" size={20} color={Colors.primary} />
              <Text style={styles.useCaseText}>
                Detect network type to optimize data usage (e.g., disable auto-play on cellular)
              </Text>
            </View>
            <View style={styles.useCaseItem}>
              <MaterialIcons name="offline-bolt" size={20} color={Colors.warning} />
              <Text style={styles.useCaseText}>
                Show offline mode when connection is lost
              </Text>
            </View>
            <View style={styles.useCaseItem}>
              <MaterialIcons name="speed" size={20} color={Colors.info} />
              <Text style={styles.useCaseText}>
                Adjust app behavior based on network quality
              </Text>
            </View>
            <View style={styles.useCaseItem}>
              <MaterialIcons name="security" size={20} color={Colors.success} />
              <Text style={styles.useCaseText}>
                Warn users about unsecured WiFi networks
              </Text>
            </View>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <MaterialIcons name="info" size={24} color={Colors.info} />
            <Text style={styles.infoTitle}>About Network Information</Text>
          </View>
          <Text style={styles.infoText}>
            Network information is updated in real-time. The app monitors connection status,
            network type, and quality to help you understand your device's connectivity. This
            information is useful for building network-aware features in your apps.
          </Text>
          {Platform.OS === 'web' && (
            <View style={styles.webWarning}>
              <MaterialIcons name="warning" size={20} color={Colors.warning} />
              <Text style={styles.webWarningText}>
                Some network features may be limited on web. Test on iOS or Android for full
                functionality.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: `${Colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  refreshButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  useCasesContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  useCasesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  useCasesTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  useCasesList: {
    gap: 12,
  },
  useCaseItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  useCaseText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  webWarning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    backgroundColor: `${Colors.warning}15`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  webWarningText: {
    flex: 1,
    fontSize: 13,
    color: Colors.warning,
    lineHeight: 18,
    fontWeight: '500',
  },
});
