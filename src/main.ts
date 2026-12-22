import './assets/input.css';
import './assets/liquid.css';

import { createApp } from 'vue';
import App from './App.vue';
import { reveal } from './reveal';
import { vSheen } from './directives/sheen';
import router from './router';
import { initTheme } from './composables/useTheme';
import { applySurface, surface } from './graphics/surface';
import { initAnalytics } from './analytics';

initTheme();
applySurface(surface.value);
initAnalytics();

const app = createApp(App);
app.directive('reveal', reveal);
app.directive('sheen', vSheen);
app.use(router);
app.mount('#app');
