import axios from 'axios';

const state = {
  pedidos: []
};

const mutations = {
  SET_PEDIDOS(state, pedidos) {
    state.pedidos = pedidos;
  },
  UPDATE_PEDIDO_ESTADO(state, updatedPedido) {
    const index = state.pedidos.findIndex(pedido => pedido.pk_pedido === updatedPedido.pk_pedido);
    if (index !== -1) {
      state.pedidos.splice(index, 1, updatedPedido);
    }
  }
};

const actions = {
    async fetchPedidos({ commit }, searchQuery = '') {
      try {
        const response = await axios.get(`/api/pedidos/${searchQuery}`);
        commit('SET_PEDIDOS', response.data || []);
      } catch (error) {
        console.error('Error fetching pedidos:', error);
        commit('SET_PEDIDOS', []);
      }
    },
    async toggleEstado({ commit }, pedido) {
      try {
        await axios.patch(`/api/pedidos/${pedido.pk_pedido}`);
        const updatedPedido = { ...pedido, fk_estado: pedido.fk_estado === 1 ? 2 : 1 };
        commit('UPDATE_PEDIDO_ESTADO', updatedPedido);
      } catch (error) {
        console.error('Error updating estado:', error);
      }
    }
  };

const getters = {
  pedidos: state => state.pedidos
};

export default {
    namespaced:true,
  state,
  mutations,
  actions,
  getters
};
