
import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient, processLock } from '@supabase/supabase-js'

export const supabase = createClient(
  "https://ltefhqotzdlcsdfemrwv.supabase.co",
  "eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0ZWZocW90emRsY3NkZmVtcnd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0Njg3NzksImV4cCI6MjA3MjA0NDc3OX0.moka5fw_dl-m9H2jMY65Lfa9Q_e681AFmBMvLvNW2IE",
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      lock: processLock,
    },
  })
        