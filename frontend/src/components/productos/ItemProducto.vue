<!-- src/components/ProductItem.vue -->
<template>
    <div class="card">
      <div id="productImagesCarousel" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item" :class="{ active: index === 0 }" v-for="(image, index) in product.images" :key="index">
            <img :src="image" class="d-block w-100" :alt="product.name">
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#productImagesCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#productImagesCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      <div class="card-body text-center">
        <h5 class="card-title">{{ product.name }}</h5>
        <p class="card-text">{{ product.price }}</p>
        <router-link :to="{ name: 'ProductDetail', params: { id: product.id } }" class="btn btn-primary">Ver Detalle</router-link>
        <button class="btn btn-success mt-2">Agregar al Carrito</button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      product: {
        type: Object,
        required: true
      }
    }
  };
  </script>
  