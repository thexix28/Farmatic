<!-- src/views/ProductDetail.vue -->
<template>
    <div class="container mt-5">
      <h2>{{ product.name }}</h2>
      <p>{{ product.price }}</p>
      <p>Detalles del producto...</p>
      <!-- Aquí puedes agregar más detalles del producto -->
    </div>
  </template>
  
  <script>
  export default {
    props: {
      id: {
        type: Number,
        required: true
      }
    },
    data() {
      return {
        product: {}
      };
    },
    created() {
      // Aquí deberías obtener los detalles del producto desde tu API
      const products = [
        { id: 1, name: 'Producto 1', price: '$10' },
        { id: 2, name: 'Producto 2', price: '$15' },
        { id: 3, name: 'Producto 3', price: '$20' },
        { id: 4, name: 'Producto 4', price: '$25' }
      ];
      this.product = products.find(p => p.id === this.id);
    }
  };
  </script>
  