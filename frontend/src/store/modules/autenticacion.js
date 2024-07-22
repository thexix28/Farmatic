// store/modules/autenticacion.js
import axios from 'axios';

const state = {
  token: null,
  user: null
};

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token;
  },
  SET_USER(state, user) {
    state.user = user;
  },
  CLEAR_AUTH_DATA(state) {
    state.token = null;
    state.user = null;
  }
};

const actions = {
  async login({ commit }, authData) {
    try {
      const response = await axios.post('http://localhost:3000/api/usuarios/login', {
        correo: authData.correo,
        clave: authData.clave
      }, {
        withCredentials: true // Asegúrate de incluir las cookies en la solicitud
      });
      commit('SET_TOKEN', response.data.token);
      console.log(response.data.token);
    } catch (error) {
      throw new Error(error.response?.data?.mensaje || 'Error al iniciar sesión.');
    }
  },

  async logout({ commit }) {
    try {
      await axios.post('http://localhost:3000/api/usuarios/logout', {}, {
        withCredentials: true
      });
      commit('CLEAR_AUTH_DATA');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }
};


const getters = {
  isAuthenticated(state) {
    console.log('Estado de autenticación:', !!state.token);
    return !!state.token;
  },
  getUser(state) {
    return state.user;
  }
};

export default {
  state,
  mutations,
  actions,
  getters
};
