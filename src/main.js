import { createApp } from 'vue';
import App from './App.vue';
import { setupPlugin } from './plugins';
import './styles/index.scss';

const app = createApp(App);
setupPlugin(app);
app.mount('#app');
