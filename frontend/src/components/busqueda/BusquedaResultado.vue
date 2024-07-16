<template>
  <div>
    <h2 class="m-5">Resultados de búsqueda para "{{ searchQuery }}"</h2>
    <div class="text-center no-encontrada" v-if="filteredProducts.length === 0">
      <p>No se encontraron coincidencias con tu búsqueda.</p>
    </div>
    <div v-else>
      <div class="row mx-4">
  <div class="col-md-4 mb-4" v-for="producto in paginatedResults" :key="producto.pk_producto">
    <ItemProducto v-if="producto && producto.pk_producto" :producto="producto" @add-to-cart="addToCart" />

  </div>
</div>
      <PaginacionGeneral :current-page="currentPage" :total-pages="totalPages" @page-changed="changePage" />
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import ItemProducto from '../productos/ItemProducto.vue';
import PaginacionGeneral from '../general/PaginacionGeneral.vue';

export default {
  name: 'BusquedaResultado',
  components: {
    ItemProducto,
    PaginacionGeneral
  },
  data() {
    return {
      searchQuery: this.$route.query.q || '',
      currentPage: 1,
      itemsPerPage: 15,
      productos: [] // Aquí se cargarán los productos filtrados
    };
  },
  computed: {
    filteredProducts() {
      console.log('Productos filtrados:', this.productos); // Agrega este lo
    return this.productos.filter(producto => {
      
      if (!producto) return false; // Evitar acceder a null
      console.log(producto.pk_producto, producto.nombre); 
        const productName = producto.nombre ? producto.nombre.toLowerCase() : '';
        const searchQuery = this.searchQuery.toLowerCase();
        return productName.includes(searchQuery) 
    });
},
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    },
    paginatedResults() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredProducts.slice(start, end).filter(Boolean);
    }
  },
  methods: {
    async fetchProducts() {
      try {
        const response = await axios.post('http://localhost:3000/api/productos/buscar', {
          nombre: this.searchQuery
        });
        this.productos = response.data.data || []; // Asegúrate de que sea un array
        console.log('Productos recibidos:', this.productos);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    },
    changePage(page) {
      if (page > 0 && page <= this.totalPages) {
        this.currentPage = page;
      }
    },
    addToCart(producto) {
      console.log('Producto agregado al carrito:', producto);
    },
    handleSearchQueryChange(newQuery) {
      this.searchQuery = newQuery;
      this.currentPage = 1; // Reiniciar la página al hacer una nueva búsqueda
      this.fetchProducts();
    }
  },
  watch: {
    '$route.query.q': 'handleSearchQueryChange'
  },
  created() {
    this.fetchProducts();
  }
};
</script>

<style scoped>
.page-item.disabled .page-link {
  pointer-events: none;
  color: #6c757d;
  background-color: #fff;
  border-color: #dee2e6;
}

.no-encontrada {
  height: 300px;
  align-content: center;
}

.page-item.active .page-link {
  z-index: 1;
  color: #fff;
  background-color: #007bff;
  border-color: #007bff;
}
</style>
