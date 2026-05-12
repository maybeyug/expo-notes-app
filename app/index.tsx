import { useState } from 'react';
import { FlatList, Image, ImageBackground, KeyboardAvoidingView, Platform, Pressable, StatusBar, StyleSheet, Text, TextInput, useColorScheme, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

export default function Index() {

    const colorScheme = useColorScheme();
    const { height, width } = useWindowDimensions();
    const [isDark, setIsDark] = useState(colorScheme === 'dark');
    const [searchQuery, setSearchQuery] = useState('');
    const [showNote, setShowNote] = useState(true)

    const [title,setTitle] = useState("")
    const [desc,setDesc] = useState("")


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
    <>
     { showNote ?     (<SafeAreaView style={[styles.body, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      //Header
      <View style={styles.header}>
          //Leftside
          <View style={styles.headerLeft}>
            <Text style={[styles.greeting, {color: theme.textTertiary}]}>Welcome Back</Text>
            <Text style={[styles.title, {color: theme.text}]}>Your Notes</Text>
          </View>

          //Right side-toggle-theme
          <Pressable style={[styles.toggleBtn, {backgroundColor: theme.surface}]} onPress={()=>setIsDark(!isDark)}>
            <Ionicons 
              name={isDark ? "moon" : "sunny"} 
              size={20} 
              color={theme.text} 
            />
          </Pressable>

      </View>

      //Search
      <View style={[styles.searchContainer, {backgroundColor: theme.surface, borderColor: theme.border}]}>
        <Ionicons name="search" size={18} color={theme.textTertiary} />
        <TextInput 
          style={[styles.searchInput, {color: theme.text}]}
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
            style={[styles.noteCard, {backgroundColor: theme.card, borderColor: theme.border}]}
            onPress={()=>setShowNote(!showNote)}
          >
            //Leftside Content
            <View style={styles.noteDetails}>
              <Text style={[styles.noteTitle, {color: theme.text}]}>{item.title}</Text>
              <Text style={[styles.noteDescPreview, {color: theme.textSecondary}]}  numberOfLines={2}>{item.description}</Text>

              <View style={styles.noteFooter}>
                <View style={styles.footerItem}>
                    <Ionicons name="calendar-outline" size={13} color={theme.textTertiary} />
                    <Text style={[styles.footerItemText, {color: theme.textTertiary}]}>
                      {item.date}
                    </Text>
                </View>
                <View style={styles.footerItem}>
                   <Ionicons name="time-outline" size={13} color={theme.textTertiary} />
                  <Text style={[styles.footerItemText, {color: theme.textTertiary}]}>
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
      <Text style={{color: theme.textTertiary,textAlign:"center", fontSize:12, paddingVertical:2}}>
        {width} x {height}
      </Text>
    </SafeAreaView>) : 
    (
      //Second Screen
      <SafeAreaView style={[styles.body, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      //Top Header
      <View style={[styles.noteHeader, { paddingVertical: 12, marginBottom: 16}]}>
        <Pressable style={[styles.backBtn, {backgroundColor: theme.surface}]} onPress={()=>setShowNote(!showNote)}>
            <Ionicons 
              name={'arrow-back'} 
              size={20} 
              color={theme.text} 
            />
          </Pressable>
        <Pressable style={[styles.savebtn, {backgroundColor: theme.card, borderColor: theme.border}]} onPress={()=>setShowNote(!showNote)}>
            <Text style={[{color: theme.text, fontWeight: '600'}]}>Save</Text>
          </Pressable>
      </View>

      <View style={styles.bannerContainer}>
        <ImageBackground source={{uri:notesData[0].banner}} resizeMode="cover" style={styles.imageBanner}/>
      </View>
      
      <KeyboardAvoidingView behavior={Platform.OS === 'ios'? 'padding' : 'height'} style={{flex: 1, paddingHorizontal: 1}}>
          <TextInput 
          placeholder='Morning Workout Plan'
          value={title}
          onChangeText={setTitle}
          placeholderTextColor={theme.textSecondary}
          style={[styles.titleInput, {color: theme.text, borderColor: theme.border, backgroundColor: theme.surface}]}
          />
          <TextInput 
          placeholder='Completed 30 minutes of cardio..'
          value={desc}
          onChangeText={setDesc}
          placeholderTextColor={theme.textSecondary}
          style={[styles.descInput, {color: theme.text, borderColor: theme.border, backgroundColor: theme.surface}]}
          multiline
          />
      </KeyboardAvoidingView>
      </SafeAreaView>) }
    </>
  );
}

const styles = StyleSheet.create({
  //Different Page
  backBtn:{
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  savebtn:{
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    borderRadius: 8,
    borderWidth: 1,
  },

  bannerContainer:{
    width: '100%',
    height: 220,
    marginBottom: 20,
  },

  imageBanner:{
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  titleInput:{
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },

  descInput:{
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    textAlignVertical: 'top',
    minHeight: 150,
  },

  noteHeader:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems: "center"
  },

  //Show all Notes
  body:{
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
  },
  header:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 12,
  },
  headerLeft:{
    flex: 1,
  },
  greeting:{
    fontSize: 14,
    color: '#8f8f8f',
    marginBottom: 4,
    fontWeight: '400',
  },
  title:{
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
  },
  toggleBtn:{
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  searchContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
    height: 44,
  },
  searchInput:{
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#000000',
  },
  listContent:{
    paddingBottom: 20,
  },
  noteCard:{
    flexDirection: 'row',
    backgroundColor: '#fafafa',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  noteDetails:{
    flex: 1,
    marginRight: 12,
  },
  noteTitle:{
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 6,
  },
  noteDescPreview:{
    fontSize: 13,
    color: '#4f4f4f',
    marginBottom: 8,
    lineHeight: 18,
  },
  noteFooter:{
    flexDirection: 'row',
    gap: 12,
  },
  footerItem:{
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerItemText:{
    fontSize: 12,
    color: '#8f8f8f',
  },
  noteImage:{
    width: 80,
    height: 80,
    borderRadius: 8,
  },

})