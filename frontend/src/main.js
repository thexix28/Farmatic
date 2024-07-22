import { createApp } from 'vue'; // Importa createApp en lugar de Vue
import App from './App.vue';
import router from './router';
import store from './store';
import axios from 'axios';
import NavBarGeneral from './components/general/NavBarGeneral.vue'
import FooterGeneral from './components/general/FooterGeneral.vue';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faTwitter, faGithub, faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faRightFromBracket, faTrash, faPenToSquare, faPlus,  faMinus,  faCartShopping, faHome, faMagnifyingGlass , faUser,faLock, faEnvelope } from '@fortawesome/free-solid-svg-icons';

library.add( faRightFromBracket,faPenToSquare, faPlus,faMinus, faLinkedin,  faInstagram, faFacebook,faGithub ,faTwitter, faCartShopping,faMagnifyingGlass, faHome, faUser, faLock, faEnvelope, faTrash)

const app = createApp(App)
.component('font-awesome-icon', FontAwesomeIcon)
.component('FooterGeneral', FooterGeneral)
.component('NavBarGeneral', NavBarGeneral )

store.dispatch('autenticacion/initializeAuth')

// Configura la URL base para las peticiones HTTP
axios.defaults.baseURL = 'http://localhost:3000';

app.use(router);
app.use(store);

app.mount('#app');
