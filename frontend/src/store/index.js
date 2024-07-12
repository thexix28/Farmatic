import { createStore } from 'vuex';
import carro from './modules/carro'; // Importa el módulo del carrito

const store = createStore({
  modules: {
    carro, // Registra el módulo del carrito
    // Otros módulos aquí si los tienes
  }
});

export default store;
