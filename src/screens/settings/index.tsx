import React from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowRight2,
  Book,
  Code1,
  DocumentText,
  FilterRemove,
  Global,
  InfoCircle,
  Location,
  People,
  Refresh,
} from 'iconsax-react-nativejs';
import { AppDispatch, RootState } from '../../store';
import { resetFilter as resetCharacterFilter } from '../../store/slices/characterSlice';
import { resetFilter as resetLocationFilter } from '../../store/slices/locationSlice';
import { resetFilter as resetEpisodeFilter } from '../../store/slices/epsidosSlice';
import { getCharacters } from '../../store/actions/charatersActions';
import { getLocations } from '../../store/actions/locationActions';
import { getEpisidos } from '../../store/actions/epsidosActions';
import AppColors from '../../theme/colors';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import packageJson from '../../../package.json';

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
  isLast?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  subtitle,
  value,
  onPress,
  showChevron = true,
  isLast = false,
}) => {
  const Container = onPress ? TouchableOpacity : View;
  return (
    <Container
      style={[styles.item, !isLast && styles.itemBorder]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.itemIcon}>{icon}</View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{title}</Text>
        {subtitle ? <Text style={styles.itemSubtitle}>{subtitle}</Text> : null}
      </View>
      {value ? <Text style={styles.itemValue}>{value}</Text> : null}
      {onPress && showChevron ? (
        <ArrowRight2 size={18} color={AppColors.GRAY} />
      ) : null}
    </Container>
  );
};

const Settings: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { characters, params: characterParams } = useSelector(
    (state: RootState) => state.characters,
  );
  const { locations, params: locationParams } = useSelector(
    (state: RootState) => state.locations,
  );
  const { episidos, params: episodeParams } = useSelector(
    (state: RootState) => state.epsidos,
  );

  const activeFilterCount = [
    characterParams.name,
    characterParams.status,
    characterParams.gender,
    locationParams.name,
    locationParams.type,
    locationParams.dimension,
    episodeParams.name,
    episodeParams.episode,
  ].filter(Boolean).length;

  const handleResetAllFilters = () => {
    Alert.alert(
      'Reset All Filters',
      'Clear all active search and filter selections across Characters, Locations, and Episodes?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            dispatch(
              resetCharacterFilter({
                name: null,
                status: null,
                gender: null,
                species: null,
                type: null,
              }),
            );
            dispatch(
              resetLocationFilter({
                name: null,
                type: null,
                dimension: null,
              }),
            );
            dispatch(
              resetEpisodeFilter({
                name: null,
                episode: null,
              }),
            );
            dispatch(getCharacters({ page: 1 }));
            dispatch(getLocations({ page: 1 }));
            dispatch(getEpisidos({ page: 1 }));
            Alert.alert('Done', 'All filters have been reset.');
          },
        },
      ],
    );
  };

  const handleRefreshAll = () => {
    dispatch(getCharacters({ ...characterParams, page: 1 }));
    dispatch(getLocations({ ...locationParams, page: 1 }));
    dispatch(getEpisidos({ ...episodeParams, page: 1 }));
    Alert.alert('Refreshed', 'Latest data is being fetched from the API.');
  };

  const openUrl = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Unable to open this link.');
      }
    } catch {
      Alert.alert('Error', 'Unable to open this link.');
    }
  };

  return (
    <View style={[defaultScreenStyle.container, styles.screen]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* App Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.appName}>Rick and Morty</Text>
              <Text style={styles.appSubtitle}>Interdimensional Explorer</Text>
            </View>
            <View style={styles.versionBadge}>
              <Text style={styles.versionText}>v{packageJson.version}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <People size={20} color={AppColors.WHITE} variant="Bold" />
              <Text style={styles.statCount}>{characters.length}</Text>
              <Text style={styles.statLabel}>Characters</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Location size={20} color={AppColors.WHITE} variant="Bold" />
              <Text style={styles.statCount}>{locations.length}</Text>
              <Text style={styles.statLabel}>Locations</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Book size={20} color={AppColors.WHITE} variant="Bold" />
              <Text style={styles.statCount}>{episidos.length}</Text>
              <Text style={styles.statLabel}>Episodes</Text>
            </View>
          </View>
        </View>

        {/* Data & Filters */}
        <Text style={styles.sectionTitle}>Data & Filters</Text>
        <View style={styles.card}>
          <SettingItem
            icon={<FilterRemove size={22} color={AppColors.FIRTS} />}
            title="Reset All Filters"
            subtitle={
              activeFilterCount > 0
                ? `${activeFilterCount} active filter${activeFilterCount > 1 ? 's' : ''}`
                : 'No active filters'
            }
            onPress={handleResetAllFilters}
          />
          <SettingItem
            icon={<Refresh size={22} color={AppColors.FIRTS} />}
            title="Refresh Data"
            subtitle="Re-fetch characters, locations, and episodes"
            onPress={handleRefreshAll}
            isLast
          />
        </View>

        {/* API & Resources */}
        <Text style={styles.sectionTitle}>API & Resources</Text>
        <View style={styles.card}>
          <SettingItem
            icon={<Global size={22} color={AppColors.FIRTS} />}
            title="The Rick and Morty API"
            subtitle="rickandmortyapi.com"
            onPress={() => openUrl('https://rickandmortyapi.com/')}
          />
          <SettingItem
            icon={<DocumentText size={22} color={AppColors.FIRTS} />}
            title="API Documentation"
            subtitle="Explore REST endpoints and schemas"
            onPress={() => openUrl('https://rickandmortyapi.com/documentation')}
            isLast
          />
        </View>

        {/* About */}
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <SettingItem
            icon={<InfoCircle size={22} color={AppColors.FIRTS} />}
            title="Version"
            value={packageJson.version}
            showChevron={false}
          />
          <SettingItem
            icon={<Code1 size={22} color={AppColors.FIRTS} />}
            title="Built With"
            subtitle="React Native • TypeScript • Redux Toolkit"
            showChevron={false}
            isLast
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#F5F7F7',
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: AppColors.FIRTS,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: AppColors.WHITE,
  },
  appSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  versionBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  versionText: {
    color: AppColors.WHITE,
    fontSize: 12,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 12,
    paddingVertical: 12,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statCount: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.WHITE,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: AppColors.GRAY,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: AppColors.WHITE,
    borderRadius: 14,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8ECEC',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F2',
  },
  itemIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#E6F3F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: AppColors.BLACK,
  },
  itemSubtitle: {
    fontSize: 12,
    color: AppColors.GRAY,
    marginTop: 2,
  },
  itemValue: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.GRAY,
    marginRight: 4,
  },
});
