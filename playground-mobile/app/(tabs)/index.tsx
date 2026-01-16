import { Image } from 'expo-image'
import { StyleSheet } from 'react-native'

import ParallaxScrollView from '@/components/parallax-scroll-view'
import { ThemedView } from '@/components/themed-view'
import { Text } from 'design-system-challenge/native'

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <Text variant='h1' color='primary'>
          Hello, h1 Design System!
        </Text>
        <Text variant='h2' color='primary'>
          Hello, h2 Design System!
        </Text>
        <Text variant='body' color='primary'>
          Hello, body Design System!
        </Text>
        <Text variant='label' color='primary'>
          Hello, label Design System!
        </Text>
        <Text variant='small' color='primary' fontWeight='700'>
          Hello, small Design System!
        </Text>
      </ThemedView>
    </ParallaxScrollView>
  )
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'column',
    gap: 24,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
})
