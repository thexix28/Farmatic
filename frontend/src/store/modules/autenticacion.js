import axios from 'axios';

const state = {
  token: localStorage.getItem('jwt') || null,
  user: JSON.parse(localStorage.getItem('usuario')) || null
};

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token;
    localStorage.setItem('jwt', token);
  },
  SET_USER(state, user) {
    console.log('Guardando usuario en el estado y localStorage:', user);
    state.user = user;
    localStorage.setItem('usuario', JSON.stringify(user))
  },
  CLEAR_AUTH_DATA(state) {
    state.token = null;
    state.user = null;
    localStorage.removeItem('jwt');
    localStorage.removeItem('usuario');
  }
};

const actions = {
  async initializeAuth({ commit }) {
    const token = localStorage.getItem('jwt');
    const user = JSON.parse(localStorage.getItem('usuario'));
    console.log('Inicializando autenticación con token y usuario:', token, user);
    if (token && user) {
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
      const { token, usuario } = response.data;
      console.log('Datos recibidos del servidor:', response.data);
      commit('SET_TOKEN', token);
      commit('SET_USER', usuario); // Usamos 'usuario' para la consistencia
    } catch (error) {
      console.error('Error en login:', error);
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
  },
  isAdmin(state) {
    return state.user && state.user.fk_rol === 1;
  }
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};
