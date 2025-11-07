import { StyleSheet, Image, TouchableOpacity, Platform, Dimensions, ViewStyle, ImageStyle, TextStyle } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useLanguage } from '@/contexts/LanguageContext';

const { width, height } = Dimensions.get('window');

export default function TabOneScreen() {
  const { t } = useLanguage();

  const handleLogin = () => {
    // TODO: Navigate to login screen
    console.log('Login pressed');
  };

  const handleRegister = () => {
    // TODO: Navigate to register screen
    console.log('Register pressed');
  };

  const isWeb = Platform.OS === 'web';
  const imageWidth = isWeb ? Math.min(width * 0.6, 500) : width * 0.8;
  const imageHeight = isWeb ? Math.min(height * 0.4, 400) : height * 0.35;
  const buttonWidth = isWeb ? Math.min(width * 0.4, 300) : width * 0.8;

  return (
    <View style={[styles.container, isWeb && webStyles.container]} darkColor="#e1c1f8ff" lightColor="#4B0082">
      {/* Image Section */}
      <View style={styles.imageContainer} darkColor="transparent" lightColor="transparent">
        <Image
          source={require('@/assets/images/Additiya.jpg')}
          style={[styles.image, { width: imageWidth, height: imageHeight }]}
          resizeMode="contain"
        />
      </View>

      {/* Tagline Section */}
      <View style={styles.taglineContainer} darkColor="transparent" lightColor="transparent">
        <Text style={[styles.taglineText, { fontSize: isWeb ? 14 : 16 }]} darkColor="#2a0445ff" lightColor="#3b033bff">
          {t('tagline')}
        </Text>
      </View>

      {/* Buttons Section */}
      <View style={styles.buttonsContainer} darkColor="transparent" lightColor="transparent">
        <TouchableOpacity
          style={[styles.button, { width: buttonWidth, paddingVertical: isWeb ? 16 : 18 }, isWeb && webStyles.button]}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { fontSize: isWeb ? 18 : 20 }]} darkColor="#2a0445ff" lightColor="#3b033bff">{t('Log In')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { width: buttonWidth, paddingVertical: isWeb ? 16 : 18 }, isWeb && webStyles.button]}
          onPress={handleRegister}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { fontSize: isWeb ? 18 : 20 }]} darkColor="#eac7f3ff" lightColor="#DDA0DD">{t('Register')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4e9fcff',
  },
  imageContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'web' ? 20 : 40,
    paddingBottom: 1,
  },
  image: {
    maxWidth: '100%',
    maxHeight: '100%',
  },
  taglineContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom:10,
  },
  taglineText: {
    color: '#2a0445ff',
    fontWeight: '600',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  buttonsContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 10,
    gap: 16,
  },
  button: {
    maxWidth: 300,
    paddingHorizontal: 32,
    backgroundColor: 'rgba(41, 2, 55, 0.8)',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1c021cff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#efd7f9ff',
    fontWeight: '600',
    letterSpacing: 1,
  },
});

// Web-specific styles
const webStyles = StyleSheet.create({
  container: {
    minHeight: Platform.select({ web: '100vh', default: undefined }) as any,
  } as ViewStyle,
  button: {
    cursor: 'pointer' as any,
  } as ViewStyle,
});
