import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.loan.app',
  appName: 'LoanApp',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  cordova: {
    preferences: {
      ScrollEnabled: 'false',
      'android-minSdkVersion': '19',
      'android-targetSdkVersion': '30',
      BackupWebStorage: 'none',
      SplashMaintainAspectRatio: 'true',
      StatusBarOverlaysWebView: 'false',
      FadeSplashScreen: 'true',
      FadeSplashScreenDuration: '500',
      ShowSplashScreen: 'false',
      ShowSplashScreenSpinner: 'false',
      SplashScreenSpinnerColor: 'white',
      SplashShowOnlyFirstTime: 'false',
      SplashScreen: 'screen',
      SplashStatusBarBackgroundColor: '#000000',
      StatusBarBackgroundColor: '#000000',
      AutoHideSplashScreen: 'false',
      SplashScreenDelay: '0'
    }
  }
};

export default config;
