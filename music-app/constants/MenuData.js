import React from 'react';
import { FontAwesome5, Entypo, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

export const MENU_DATA = [
  { icon: <FontAwesome5 name="user-alt" size={20} />, label: 'Artists' },
  { icon: <Entypo name="vinyl" size={20} />, label: 'Albums', selected: true },
  { icon: <Entypo name="music" size={20} />, label: 'Songs' },
  { icon: <Entypo name="list" size={20} />, label: 'Playlists' },
  { icon: <FontAwesome5 name="compact-disc" size={20} />, label: 'Genres' },
  { icon: <MaterialIcons name="download-done" size={20} />, label: 'Downloaded' },
  { icon: <Entypo name="video" size={20} />, label: 'Videos' },
  { icon: <MaterialCommunityIcons name="youtube-tv" size={20} />, label: 'TV/Movies'}
];
