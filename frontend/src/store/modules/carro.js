// store/modules/carro.js
const state = {
    cart: JSON.parse(localStorage.getItem('cart')) || []
  };
  
  const mutations = {
    ADD_TO_CART(state, { producto, quantity }) {
      const item = state.cart.find(item => item.pk_producto === producto.pk_producto);
      if (item) {
        item.quantity += quantity;
      } else {
        state.cart.push({ ...producto, quantity });
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(item => item.pk_producto !== productId);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    CLEAR_CART(state) {
      state.cart = [];
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  };
  
  const actions = {
    addToCart({ commit }, { producto, quantity }) {
      commit('ADD_TO_CART', { producto, quantity });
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
    cartTotal: state => parseFloat(state.cart.reduce((total, item) => total + item.precio * item.quantity, 0).toFixed(2)),
    cartItemCount: state => state.cart.reduce((total, item) => total + item.quantity, 0)
  };
  
  export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
  };
  