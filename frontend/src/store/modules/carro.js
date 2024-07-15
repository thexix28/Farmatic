// store/modules/carro.js
const state = {
    cart: JSON.parse(localStorage.getItem('cart')) || []
  };
  
  const mutations = {
    ADD_TO_CART(state, { product, quantity }) {
      const item = state.cart.find(item => item.id === product.id);
      if (item) {
        item.quantity += quantity;
      } else {
        state.cart.push({ ...product, quantity });
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(item => item.id !== productId);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    CLEAR_CART(state) {
      state.cart = [];
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  };
  
  const actions = {
    addToCart({ commit }, { product, quantity }) {
      commit('ADD_TO_CART', { product, quantity });
    },
    removeFromCart({ commit }, productId) {
      commit('REMOVE_FROM_CART', productId);
    },
    clearCart({ commit }) {
      commit('CLEAR_CART');
    }
  };
  
  const getters = {
    cartItems: state => state.cart,
    cartTotal: state => state.cart.reduce((total, item) => total + item.price * item.quantity, 0),
    cartItemCount: state => state.cart.reduce((total, item) => total + item.quantity, 0)
  };
  
  export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
  };
  