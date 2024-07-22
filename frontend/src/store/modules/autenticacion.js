import axios from 'axios';

const state = {
  token: localStorage.getItem('jwt') || null, // Inicializa el token desde localStorage
  user: null
};

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token;
    localStorage.setItem('jwt', token); // Guarda el token en localStorage
  },
  SET_USER(state, user) {
    state.user = user;
  },
  CLEAR_AUTH_DATA(state) {
    state.token = null;
    state.user = null;
    localStorage.removeItem('jwt'); // Elimina el token de localStorage
  }
};

const actions = {
  async initializeAuth({ commit }) {
    const token = localStorage.getItem('jwt'); // Obtén el token de localStorage
    console.log('Token from localStorage:', token); // Depura aquí
    if (token) {
      commit('SET_TOKEN', token);
    }
  },
  
  async login({ commit }, authData) {
    try {
      const response = await axios.post('http://localhost:3000/api/usuarios/login', {
        correo: authData.correo,
        clave: authData.clave
      }, {
        withCredentials: true // Asegúrate de incluir las cookies en la solicitud si necesitas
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
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};
