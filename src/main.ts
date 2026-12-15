import './assets/input.css';
import './assets/liquid.css';

import { createApp } from 'vue';
import App from './App.vue';
import { reveal } from './reveal';
import router from './router';
import { initTheme } from './composables/useTheme';

initTheme();

const app = createApp(App);
app.directive('reveal', reveal);
app.use(router);
app.mount('#app');
