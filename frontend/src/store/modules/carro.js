const state = {
  cart: JSON.parse(localStorage.getItem('cart')) || {}
};

const mutations = {
  ADD_TO_CART(state, { userId, producto, quantity }) {
    if (!state.cart[userId]) {
      state.cart[userId] = [];
    }
    const item = state.cart[userId].find(item => item.pk_producto === producto.pk_producto);
    if (item) {
      item.quantity += quantity;
    } else {
      state.cart[userId].push({ ...producto, quantity });
    }
    localStorage.setItem('cart', JSON.stringify(state.cart));
  },
  REMOVE_FROM_CART(state, { userId, productId }) {
    if (state.cart[userId]) {
      state.cart[userId] = state.cart[userId].filter(item => item.pk_producto !== productId);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  },
  CLEAR_CART(state, userId) {
    if (state.cart[userId]) {
      state.cart[userId] = [];
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  },
  INCREMENT_QUANTITY(state, { userId, productId }) {
    const item = state.cart[userId]?.find(item => item.pk_producto === productId);
    if (item) {
      item.quantity += 1;
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  },
  DECREMENT_QUANTITY(state, { userId, productId }) {
    const item = state.cart[userId]?.find(item => item.pk_producto === productId);
    if (item && item.quantity > 1) {
      item.quantity -= 1;
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  }
};

const actions = {
  addToCart({ commit, rootState }, { producto, quantity }) {
    const userId = rootState.autenticacion.user.pk_usuario;
    commit('ADD_TO_CART', { userId, producto, quantity });
  },
  removeFromCart({ commit, rootState }, productId) {
    const userId = rootState.autenticacion.user.pk_usuario;
    commit('REMOVE_FROM_CART', { userId, productId });
  },
  clearCart({ commit, rootState }) {
    const userId = rootState.autenticacion.user.pk_usuario;
    commit('CLEAR_CART', userId);
  },
  incrementQuantity({ commit, rootState }, productId) {
    const userId = rootState.autenticacion.user.pk_usuario;
    commit('INCREMENT_QUANTITY', { userId, productId });
  },
  decrementQuantity({ commit, rootState }, productId) {
    const userId = rootState.autenticacion.user.pk_usuario;
    commit('DECREMENT_QUANTITY', { userId, productId });
  }
};

const getters = {
  cartItems: (state, getters, rootState) => {
    const userId = rootState.autenticacion.user?.pk_usuario;
    return state.cart[userId] || [];
  },
  cartTotal: (state, getters) => parseFloat(getters.cartItems.reduce((total, item) => total + item.precio * item.quantity, 0).toFixed(2)),
  cartItemCount: (state, getters) => getters.cartItems.reduce((total, item) => total + item.quantity, 0)
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};
