<!-- src/components/ProductCarousel.vue -->
<template>
    <div id="productCarousel" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-inner">
        <div class="carousel-item" :class="{ active: index === 0 }" v-for="(product, index) in products" :key="product.id">
          <product-item :product="product" />
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
  </template>
  
  <script>
  import ProductItem from '@/components/ProductItem.vue';
  
  export default {
    name:CarruselProducto,
    props: {
      products: {
        type: Array,
        required: true
      }
    },
    components: {
      ProductItem
    }
  };
  </script>
  