import axios from 'axios';

const state = {
  user: null,
  token: null,
};

const getters = {
  isAuthenticated: (state) => !!state.token,
  getUser: (state) => state.user,
};

const actions = {
  async register({ nombre, apellido, correo, clave }) {
    try {
      await axios.post('http://localhost:3000/api/usuarios', { nombre, apellido, correo, clave });
   
      // Aquí puedes manejar el registro exitoso, por ejemplo, mutando el estado o guardando el usuario
 
    } catch (error) {
      throw new Error('Error en el registro: ' + error.response.data.mensaje);
    }
  
  },

  async login({ commit }, { correo, clave }) {
    try {
      const response = await axios.post('/api/usuarios/autenticar', { correo, clave });
      commit('setToken', response.data.token);
      commit('setUser', response.data.user);
    } catch (error) {
      throw new Error('Error en el inicio de sesión: ' + error.response.data.mensaje);
    }
  },

  logout({ commit }) {
    commit('setUser', null);
    commit('setToken', null);
    axios.post('/api/usuarios/logout');
  },

};

const mutations = {
  setUser(state, user) {
    state.user = user;
  },
  setToken(state, token) {
    state.token = token;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
