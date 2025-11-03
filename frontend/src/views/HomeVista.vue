<template>
  <div>
    <CarruselHome />
    <div class="section m-5">
      <h3>Comidas y Bebidas</h3>
      <ProductoCarrusel :idCarrusel="'foodCarousel'" />
    </div>
    <div class="section m-5">
      <h3>Salud y Medicamentos</h3>
      <ProductoCarrusel :idCarrusel="'healthCarousel'" />
    </div>
  </div>
</template>

<script>
import ProductoCarrusel from '@/components/carrusel/CarruselProducto.vue';
import CarruselHome from '@/components/carrusel/CarruselHome.vue';

export default {
  components: {
    CarruselHome,
    ProductoCarrusel
  }
};
</script>

<style scoped>
.section {
  margin: 20px 0;
}
</style>
