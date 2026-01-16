import React from 'react'
import {
  darkTheme,
  lightTheme,
  Text,
  ThemeProvider,
  useTheme,
} from 'design-system-challenge/web'
import './App.css'

function App() {
  const theme = useTheme()
  const [themeMode, setThemeMode] = React.useState<'light' | 'dark'>('light')
  const isDarkMode = themeMode === 'dark'

  return (
    <ThemeProvider theme={themeMode === 'light' ? lightTheme : darkTheme}>
      <div
        className='App'
        style={{
          backgroundColor:
            themeMode === 'light'
              ? lightTheme.colors.background
              : darkTheme.colors.background,
          minHeight: '100vh',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing.l,
            padding: theme.spacing.xl,
          }}
        >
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
        </div>
        <button onClick={() => setThemeMode(isDarkMode ? 'light' : 'dark')}>
          Change theme mode
        </button>
      </div>
    </ThemeProvider>
  )
}

export default App
