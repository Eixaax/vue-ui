// main.js
import { createApp } from 'vue'
import App from './App.vue'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import router from './router'

// icons
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'myDarkTheme',
    themes: {
      myDarkTheme: {
        dark: true,
        colors: {
          background: '#282424',  
          surface: '#282424',      
          primary: '#6200ea',      
          secondary: '#03dac6',
          error: '#cf6679',
        },
      },
    },
  },
})

const app = createApp(App)

app.use(router)
app.use(vuetify)   // ✅ register vuetify
app.mount('#app')
