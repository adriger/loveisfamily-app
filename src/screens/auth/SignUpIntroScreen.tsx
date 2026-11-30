import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParams } from '../../navigation';

type Props = { navigation: NativeStackNavigationProp<AuthStackParams, 'SignUpIntro'> };

const INTRO_SLIDES = [
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta.png'),
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta-filled.png'),
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta-Onboarding-Perfil-1.png'),
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta-Onboarding-Perfil-1-2.png'),
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta-Onboarding-Perfil-2.png'),
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta-Onboarding-Perfil-2-1.png'),
  require('../../../assets/images/signup-intro/LIF-Crear-cuenta-success-validate.png'),
];

const { width, height } = Dimensions.get('window');
const SLIDE_DURATION = 2500; // 2.5 segundos por slide

export default function SignUpIntroScreen({ navigation }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev === INTRO_SLIDES.length - 1) {
          // Última slide - esperar un poco más y cerrar
          setTimeout(() => {
            navigation.replace('SignUp');
          }, 1500);
          return prev;
        }
        return prev + 1;
      });
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, [navigation]);

  const handleSkip = () => {
    navigation.replace('SignUp');
  };

  const handleNext = () => {
    if (currentSlide < INTRO_SLIDES.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      navigation.replace('SignUp');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Skip button */}
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Omitir</Text>
        </TouchableOpacity>

        {/* Image with fade animation */}
        <Animated.Image
          source={INTRO_SLIDES[currentSlide]}
          style={[
            styles.image,
            {
              opacity: fadeAnim,
            },
          ]}
          resizeMode="cover"
        />

        {/* Progress dots */}
        <View style={styles.dotsContainer}>
          {INTRO_SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === currentSlide ? '#ffffff' : 'rgba(255, 255, 255, 0.4)',
                },
              ]}
            />
          ))}
        </View>

        {/* Next button */}
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextBtnText}>→</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width,
    height,
    position: 'absolute',
  },
  skipBtn: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 100,
    flexDirection: 'row',
    gap: 8,
    zIndex: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  nextBtn: {
    position: 'absolute',
    bottom: 40,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  nextBtnText: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '600',
  },
});
