import { createStore } from 'vuex';
import carro from './modules/carro'; 
import autenticacion from './modules/autenticacion';
import pedidos from './modules/pedidos';
const store = createStore({
  modules: {
    carro, 
    autenticacion,
    pedidos,

  }
});

export default store;
