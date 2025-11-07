import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { Pressable, StyleSheet, View, Text, Image } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useLanguage } from '@/contexts/LanguageContext';

// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
return <FontAwesome size={28} style={{ marginBottom: -4 }} {...props} />;
}

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const colorScheme = useColorScheme();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'bn' : 'en');
  };

  return (
    <View style={styles.languageContainer}>
      <Pressable
        onPress={toggleLanguage}
        style={({ pressed }) => [
          styles.languageButton,
          { opacity: pressed ? 0.5 : 1 }
        ]}
      >
        <Text style={[styles.languageText, { color: Colors[colorScheme ?? 'light'].text }]}>
          {language.toUpperCase()}
        </Text>
        <FontAwesome
          name="language"
          size={18}
          color={Colors[colorScheme ?? 'light'].text}
          style={{ marginLeft: 4 }}
        />
      </Pressable>
    </View>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: useClientOnlyValue(false, true),
        headerStyle: {
          width: '80%', // Reduce tabbar width
          alignSelf: 'center',
        },
        headerTitleContainerStyle: {
          width: '80%',
          maxWidth: '80%',
        },
        headerTitleStyle: {
          fontSize: 18,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: () => (
            <Image
              source={require('@/assets/images/logo_bg_rm.png')}
              style={styles.logoHeader}
              resizeMode="contain"
            />
          ),
          headerRight: () => <LanguageSelector />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: t('exit'),
          //tabBarIcon: ({ color }) => <TabBarIcon name="code" color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  languageContainer: {
    marginRight: 15,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  languageText: {
    fontSize: 14,
    fontWeight: '600',
  },
  logoHeader: {
    width: 120,
    height: 40,
  },
});
