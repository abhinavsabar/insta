// App.js
import React from 'react';
import { StatusBar, Text, LogBox } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
// import RootNavigator from './src/screens/RootNavigator';
import HomeScreen from './src/screens/HomeScreen';

// 🚫 Ignore common RN warnings
LogBox.ignoreLogs([
  'ViewPropTypes will be removed',
  'Remote debugger',
]);

// ✅ Global Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('💥 Uncaught Error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <SafeAreaView
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#fff',
          }}
        >
          <Text style={{ fontSize: 18, color: '#333', fontWeight: '600' }}>
            Something went wrong 😢
          </Text>
        </SafeAreaView>
      );
    }
    return this.props.children;
  }
}

// ✅ App Root
const App = () => {
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <ThemeProvider>
          <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
          {/* <RootNavigator /> */}
          <HomeScreen />
        </ThemeProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
};

export default App;
