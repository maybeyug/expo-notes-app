import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, useColorScheme, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';
export default function Index() {

    const colorScheme = useColorScheme();
    const { height, width } = useWindowDimensions();
    const [isDark, setIsDark] = useState(colorScheme === 'dark');
    const [searchQuery, setSearchQuery] = useState('');

    const colors = {
    dark: {
      background: '#000000',
      surface: '#1a1a1a',
      card: '#262626',
      text: '#ffffff',
      textSecondary: '#b0b0b0',
      textTertiary: '#808080',
      border: '#404040',
    },
    light: {
      background: '#ffffff',
      surface: '#f5f5f5',
      card: '#fafafa',
      text: '#000000',
      textSecondary: '#4f4f4f',
      textTertiary: '#8f8f8f',
      border: '#e0e0e0',
    },
  };

    const theme = isDark ? colors.dark : colors.light;

    const notesData = [
    {
      id: "1",
      title: "Morning Workout Plan",
      description:
        "Completed 30 minutes of cardio and stretching. Need to focus more on consistency this week.",
      date: "May 11, 2026",
      time: "7:30 AM",
      banner:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
    {
      id: "2",
      title: "React Native Assignment",
      description:
        "Build Notes App with dark mode, FlatList, ImageBackground, and responsive layout support.",
      date: "May 10, 2026",
      time: "9:15 PM",
      banner:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    },
    {
      id: "3",
      title: "Weekend Grocery List",
      description:
        "Buy milk, bread, eggs, coffee, pasta, and fruits before Sunday evening.",
      date: "May 9, 2026",
      time: "5:00 PM",
      banner:
        "https://images.unsplash.com/photo-1542838132-92c53300491e",
    },
    {
      id: "4",
      title: "Design Inspiration",
      description:
        "Minimal UI with soft shadows and clean typography feels more modern and professional.",
      date: "May 8, 2026",
      time: "11:45 AM",
      banner:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      id: "5",
      title: "Travel Ideas",
      description:
        "Plan a short trip to the mountains during the summer break with friends.",
      date: "May 7, 2026",
      time: "3:20 PM",
      banner:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
  ];

  return (
    <SafeAreaView style={styles.body}>
      
      //Header
      <View style={styles.header}>
          //Leftside
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Welcome Back</Text>
            <Text style={styles.title}>Your Notes</Text>
          </View>

          //Right side-toggle-theme
          <Pressable style={styles.toggleBtn} onPress={()=>setIsDark(!isDark)}>
            <Ionicons 
              name={isDark ? "moon" : "sunny"} 
              size={20} 
              color={theme.text} 
            />
          </Pressable>

      </View>

      //Search
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={theme.textTertiary} />
        <TextInput 
          style={styles.searchInput}
          placeholder='Search notes..'
          placeholderTextColor={theme.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      //Notes
      <FlatList
        data={notesData} 
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => (
          <Pressable 
            style={styles.noteCard}
          >
            //Leftside Content
            <View style={styles.noteDetails}>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.noteDescPreview}>{item.description}</Text>

              <View style={styles.noteFooter}>
                <View style={styles.footerItem}>
                    <Ionicons name="calendar-outline" size={13} color={theme.textTertiary} />
                    <Text style={styles.footerItemText}>
                      {item.date}
                    </Text>
                </View>
                <View style={styles.footerItem}>
                   <Ionicons name="time-outline" size={13} color={theme.textTertiary} />
                  <Text style={styles.footerItemText}>
                    {item.time}
                  </Text>
                </View>
              </View>

            </View>

            //Rightside image
            <Image 
              source={{
                uri: item.banner
              }}
              style={styles.noteImage}
            />
          </Pressable>
        )}
      ></FlatList>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  body:{},
  header:{},
  headerLeft:{},
  greeting:{},
  title:{},
  toggleBtn:{},
  searchContainer:{},
  searchInput:{},
  listContent:{},
  noteCard:{},
  noteDetails:{},
  noteTitle:{},
  noteDescPreview:{},
  noteFooter:{},
  footerItem:{},
  footerItemText:{},
  noteImage:{},
})