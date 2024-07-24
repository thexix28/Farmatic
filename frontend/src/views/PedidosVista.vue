<template>
  <div>
    <h2 class="m-5">Lista de Pedidos</h2>
    <form class="search-form mx-auto mb-5" style="width: 40%;" @submit.prevent="filterPedidos">
      <input class="form-control ms-4 me-2" type="search" v-model="searchQuery" placeholder="Buscar pedidos..." aria-label="Search">
      <button class="btn btn-outline-primary px-3" type="submit">
        <font-awesome-icon icon="fa-solid fa-magnifying-glass" />
      </button>
    </form>
    <div v-if="pedidos.length === 0">
      <p>No se encontraron pedidos.</p>
    </div>
    <div v-else class="mx-5">
      <table class="table border border-1">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Código de Referencia</th>
            <th>Dirección</th>
            <th>Monto Total</th>
            <th>Fecha y Hora</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in paginatedResults" :key="pedido.pk_pedido">
            <td>{{ pedido.cliente }}</td>
            <td>{{ pedido.codigo_referencia }}</td>
            <td>{{ pedido.direccion }}</td>
            <td>{{ pedido.monto }}</td>
            <td>{{ pedido.fecha }}</td>
            <td>
              <div class="form-check form-switch">
                <input 
                  class="form-check-input" 
                  type="checkbox" 
                  :id="'estado-' + pedido.pk_pedido" 
                  :checked="pedido.fk_estado === 2"
                  @change="toggleEstado(pedido)"
                >
                <label class="form-check-label" :for="'estado-' + pedido.pk_pedido">
                  {{ pedido.fk_estado === 2 ? 'Entregado' : 'Pendiente' }}
                </label>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <PaginacionGeneral :current-page="currentPage" :total-pages="totalPages" @page-changed="changePage" />
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import PaginacionGeneral from '../components/general/PaginacionGeneral.vue';

export default {
  name: 'PedidosVista',
  components: {
    PaginacionGeneral
  },
  data() {
    return {
      searchQuery: '',
      currentPage: 1,
      itemsPerPage: 7
    };
  },
  computed: {
    ...mapState('pedidos', ['pedidos']),
    totalPages() {
      return Math.ceil(this.pedidos.length / this.itemsPerPage);
    },
    paginatedResults() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.pedidos.slice(start, end);
    }
  },
  methods: {
    ...mapActions('pedidos', ['fetchPedidos', 'toggleEstado']),
    filterPedidos() {
      this.currentPage = 1; // Reiniciar la página al hacer una nueva búsqueda
      this.fetchPedidos(this.searchQuery); // Llamar al backend con la consulta de búsqueda
    },
    changePage(page) {
      if (page > 0 && page <= this.totalPages) {
        this.currentPage = page;
      }
    }
  },
  created() {
    this.fetchPedidos(); // Obtener pedidos al cargar el componente
  }
};
</script>

<style scoped>
.search-form {
  display: flex;
}

.search-form input {
  flex: 1;
  margin-right: 10px;
}

.page-link {
  cursor: pointer;
}

.page-item.active .page-link {
  background-color: #007bff;
  border-color: #007bff;
  color: white;
}

.page-item.disabled .page-link {
  pointer-events: none;
  background-color: #f8f9fa;
  color: #6c757d;
}
</style>
