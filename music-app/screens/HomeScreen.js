import React from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MenuItem from '../components/Menuitem';
import { MENU_DATA } from '../constants/MenuData';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const renderItem = ({ item }) => (
    <MenuItem
      label={item.label}
      icon={item.icon}
      onPress={() => navigation.navigate('NextPage', { title: item.label })}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Library</Text>
          <Ionicons name="search" size={24} color="black" />
        </View>

        {/* Content that expands */}
        <View style={styles.content}>
          <FlatList
            data={MENU_DATA}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${item.label}-${index}`}
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: 'space-between',
              paddingVertical: 10,
            }}
          />
        </View>

        {/* Now Playing */}
        <View style={styles.nowPlaying}>
          <View style={styles.nowIndicator} />
          <Text style={styles.nowText}>Lose My Mind</Text>
          <Ionicons name="play" size={20} />
          <Ionicons name="chevron-forward" size={20} />
        </View>

        {/* Bottom Navigation */}
        <View style={[styles.bottomNav, { paddingBottom: insets.bottom || 10 }]}>
          <Ionicons name="home-outline" size={24} color="white" />
          <Ionicons name="chatbubble-outline" size={24} color="white" />
          <Ionicons name="musical-notes" size={24} color="teal" />
          <Ionicons name="bag-outline" size={24} color="white" />
          <Ionicons name="person-outline" size={24} color="white" />
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#eee',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#d9d9d9',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  content: {
    flex: 1, // key to filling space between header and footer
    backgroundColor: '#eee',
  },
  nowPlaying: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ccc',
    padding: 12,
    justifyContent: 'space-between',
  },
  nowIndicator: {
    width: 20,
    height: 20,
    backgroundColor: '#333',
  },
  nowText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#000',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
});
