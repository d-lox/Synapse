import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dlox.synapse',
  appName: 'Synapse',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SystemBars: {
      insetsHandling: 'css'
    }
  }
};

export default config;
