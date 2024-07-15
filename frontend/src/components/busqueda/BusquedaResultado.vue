<template>
    <div>
      <h2 class="m-5">Resultados de búsqueda para "{{ searchQuery }}"</h2>
      <div class="text-center no-encontrada" v-if="filteredProducts.length === 0">
        <p>No se encontraron coincidencias con tu búsqueda.</p>
      </div>
      <div v-else>
        <div class="row mx-4">
          <div class="col-md-4 mb-4" v-for="product in paginatedResults" :key="product.id">
            <ItemProducto :product="product" @add-to-cart="addToCart" />
          </div>
        </div>
        <PaginacionGeneral :current-page="currentPage" :total-pages="totalPages" @page-changed="changePage" />
      </div>
    </div>
  </template>
  
  <script>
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
        products: [] // Aquí se cargarán los productos filtrados
      };
    },
    computed: {
      filteredProducts() {
        return this.products.filter(product => 
          product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      },
      totalPages() {
        return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
      },
      paginatedResults() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.filteredProducts.slice(start, end);
      }
    },
    methods: {
      changePage(page) {
        if (page > 0 && page <= this.totalPages) {
          this.currentPage = page;
        }
      },
      addToCart(product) {
        console.log('Producto agregado al carrito:', product);
      }
    },
    watch: {
      '$route.query.q'(newQuery) {
        this.searchQuery = newQuery;
        this.currentPage = 1; // Reiniciar la página al hacer una nueva búsqueda
      }
    },
    created() {
      // Aquí deberías cargar tus productos desde la fuente de datos real
      this.products = [
        { id: 1, name: 'Producto 1', price: 10, images: ['img1.jpg'], description: 'Descripción del Producto 1' },
        { id: 2, name: 'Producto 2', price: 15, images: ['img2.jpg'], description: 'Descripción del Producto 2' },
        { id: 3, name: 'Producto 3', price: 70, description: 'Descripción del Producto 3', images: 'https://via.placeholder.com/1000x200.png?text=Producto+3' },
        { id: 4, name: 'Producto 4', price: 25, description: 'Descripción del Producto 4', images: 'https://via.placeholder.com/1000x200.png?text=Producto+4' },
        { id: 5, name: 'Producto 5', price: 30, description: 'Descripción del Producto 5', images: 'https://via.placeholder.com/1000x200.png?text=Producto+5' },
        { id: 6, name: 'Producto 6', price: 35, description: 'Descripción del Producto 6', images: 'https://via.placeholder.com/1000x200.png?text=Producto+6' },
        { id: 7, name: 'Producto 7', price: 40, description: 'Descripción del Producto 7', images: 'https://via.placeholder.com/1000x200.png?text=Producto+7' },
        { id: 8, name: 'Producto 8', price: 5, description: 'Descripción del Producto 8', images: 'https://via.placeholder.com/1000x200.png?text=Producto+8' },
        { id: 9, name: 'Producto 9', price: 50, description: 'Descripción del Producto 9', images: 'https://via.placeholder.com/1000x200.png?text=Producto+9' },
        { id: 10, name: 'Producto 10', price: 55, description: 'Descripción del Producto 10', images: 'https://via.placeholder.com/1000x200.png?text=Producto+10' },
        { id: 11, name: 'Producto 11', price: 60, description: 'Descripción del Producto 11', images: 'https://via.placeholder.com/1000x200.png?text=Producto+11' },
        { id: 12, name: 'Producto 12', price: 65, description: 'Descripción del Producto 12', images: 'https://via.placeholder.com/1000x200.png?text=Producto+12' },
        { id: 13, name: 'Producto 6', price: 35, description: 'Descripción del Producto 6', images: 'https://via.placeholder.com/1000x200.png?text=Producto+6' },
        { id: 14, name: 'Producto 7', price: 80, description: 'Descripción del Producto 7', images: 'https://via.placeholder.com/1000x200.png?text=Producto+7' },
        { id: 15, name: 'Producto 8', price: 45, description: 'Descripción del Producto 8', images: 'https://via.placeholder.com/1000x200.png?text=Producto+8' },
        { id: 16, name: 'Producto 9', price: 50, description: 'Descripción del Producto 9', images: 'https://via.placeholder.com/1000x200.png?text=Producto+9' },
        { id: 17, name: 'Producto 10', price: 55, description: 'Descripción del Producto 10', images: 'https://via.placeholder.com/1000x200.png?text=Producto+10' },
        { id: 18, name: 'Producto 11', price: 80, description: 'Descripción del Producto 11', images: 'https://via.placeholder.com/1000x200.png?text=Producto+11' },
        { id: 19, name: 'Producto 12', price: 5, description: 'Descripción del Producto 12', images: 'https://via.placeholder.com/1000x200.png?text=Producto+12' }
        // Añadir más productos según sea necesario
      ];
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

