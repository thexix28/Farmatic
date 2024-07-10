// const state = {
//     token: localStorage.getItem('token') || '',
//     user: {}
//   };
  
//   const mutations = {
//     auth_success(state, token) {
//       state.token = token;
//     },
//     auth_error(state) {
//       state.token = '';
//     },
//     logout(state) {
//       state.token = '';
//       state.user = {};
//     },
//     set_user(state, user) {
//       state.user = user;
//     }
//   };
  
//   const actions = {
//     async login({ commit }, user) {
//       try {
//         const response = await axios.post('http://localhost:3000/api/auth/login', user);
//         const token = response.data.token;
//         localStorage.setItem('token', token);
//         axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//         commit('auth_success', token);
//         commit('set_user', response.data.user);
//       } catch (err) {
//         commit('auth_error');
//         localStorage.removeItem('token');
//       }
//     },
//     async register({ commit }, user) {
//       try {
//         await axios.post('http://localhost:3000/api/auth/register', user);
//       } catch (err) {
//         commit('auth_error');
//       }
//     },
//     logout({ commit }) {
//       commit('logout');
//       localStorage.removeItem('token');
//       delete axios.defaults.headers.common['Authorization'];
//     }
//   };
  
//   const getters = {
//     isLoggedIn: state => !!state.token,
//     user: state => state.user
//   };
  
//   export default {
//     state,
//     mutations,
//     actions,
//     getters
//   };
  