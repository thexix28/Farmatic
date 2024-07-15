<template>
    <div>
      <h2 class="m-5">Lista de Pedidos</h2>
      <form class="search-form mx-auto mb-5 " style="width: 40%;" @submit.prevent="filterPedidos">
        <input class="form-control ms-4 me-2" type="search" v-model="searchQuery" placeholder="Buscar pedidos..." aria-label="Search">
        <button class="btn btn-outline-primary px-3" type="submit">
          <font-awesome-icon icon="fa-solid fa-magnifying-glass" />
        </button>
      </form>
      <div v-if="filteredPedidos.length === 0">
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
          <tr v-for="pedido in paginatedResults" :key="pedido.id">
            <td>{{ pedido.cliente }}</td>
            <td>{{ pedido.codigoReferencia }}</td>
            <td>{{ pedido.direccion }}</td>
            <td>{{ pedido.montoTotal }}</td>
            <td>{{ pedido.fechaHora }}</td>
            <td>
              <div class="form-check form-switch">
                <input class="form-check-input" type="checkbox" :id="'estado-' + pedido.id" v-model="pedido.entregado" @change="toggleEstado(pedido)">
                <label class="form-check-label" :for="'estado-' + pedido.id">{{ pedido.entregado ? 'Entregado' : 'Pendiente' }}</label>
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
        itemsPerPage: 7,
        pedidos: [
          // Aquí deberías cargar tus pedidos desde la fuente de datos real
          { id: 1, cliente: 'hola 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true },
          { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true }, { id: 1, cliente: 'Cliente 1', codigoReferencia: 'REF123', direccion: 'Dirección 1', montoTotal: '$100', fechaHora: '2024-07-11 12:34', entregado: false },
          { id: 2, cliente: 'Cliente 2', codigoReferencia: 'REF124', direccion: 'Dirección 2', montoTotal: '$200', fechaHora: '2024-07-12 13:45', entregado: true },
          // Añadir más pedidos según sea necesario
        ],
        filteredPedidos: []
      };
    },
    computed: {
      totalPages() {
        return Math.ceil(this.filteredPedidos.length / this.itemsPerPage);
      },
      paginatedResults() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.filteredPedidos.slice(start, end);
      }
    },
    methods: {
      filterPedidos() {
        const query = this.searchQuery.toLowerCase();
        this.filteredPedidos = this.pedidos.filter(pedido =>
          pedido.cliente.toLowerCase().includes(query) ||
          pedido.codigoReferencia.toLowerCase().includes(query) ||
          pedido.direccion.toLowerCase().includes(query) ||
          pedido.montoTotal.toLowerCase().includes(query) ||
          pedido.fechaHora.toLowerCase().includes(query) ||
          (pedido.entregado ? 'entregado' : 'pendiente').includes(query)
        );
        this.currentPage = 1; // Reiniciar la página al hacer una nueva búsqueda
      },
      changePage(page) {
        if (page > 0 && page <= this.totalPages) {
          this.currentPage = page;
        }
      },
      toggleEstado(pedido) {
        // Aquí puedes manejar el cambio de estado del pedido, si es necesario
        console.log(`Pedido ${pedido.id} entregado: ${pedido.entregado}`);
      }
    },
    created() {
      this.filteredPedidos = this.pedidos; // Inicialmente mostrar todos los pedidos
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
 
