import { createStore } from 'vuex';
import carro from './modules/carro'; // Importa el módulo del carrito
import autenticacion from './modules/autenticacion';
import pedidos from './modules/pedidos';
const store = createStore({
  modules: {
    carro, // Registra el módulo del carrito
    autenticacion,
    pedidos,

  }
});

export default store;
