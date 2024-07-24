import axios from 'axios';

const state = {
  token: localStorage.getItem('jwt') || null,
  user: JSON.parse(localStorage.getItem('user')) || null
};

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token;
    localStorage.setItem('jwt', token);
  },
  SET_USER(state, user) {
    state.user = user;
    localStorage.setItem('user', JSON.stringify(user));
  },
  CLEAR_AUTH_DATA(state) {
    state.token = null;
    state.user = null;
    localStorage.removeItem('jwt');
    localStorage.removeItem('user');
  }
};

const actions = {
  async initializeAuth({ commit }) {
    const token = localStorage.getItem('jwt');
    const user = JSON.parse(localStorage.getItem('user'));
    if (token) {
      commit('SET_TOKEN', token);
      commit('SET_USER', user);
    }
  },

  async login({ commit }, authData) {
    try {
      const response = await axios.post('http://localhost:3000/api/usuarios/login', {
        correo: authData.correo,
        clave: authData.clave
      }, {
        withCredentials: true
      });
      commit('SET_TOKEN', response.data.token);
      commit('SET_USER', { pk_usuario: response.data.pk_usuario });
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
    return !!state.token;
  },
  getUser(state) {
    return state.user;
  }
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};
