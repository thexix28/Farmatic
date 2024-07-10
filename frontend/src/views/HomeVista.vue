<!-- src/views/Home.vue -->
<template>
  <div>
    <CarruselHome />
    <div class="section">
      <h2>Comidas y Bebidas</h2>
      <!-- Aquí puedes añadir tu código para la lista de productos -->
    </div>
    <div class="section">
      <h2>Salud y Medicamentos</h2>
      <!-- Aquí puedes añadir tu código para la lista de productos -->
    </div>
  </div>
</template>
<script>
import CarruselHome from '../components/carrusel/CarruselHome.vue';
// import ProductCarousel from '@/components/ProductCarousel.vue';

export default {
components: {
  CarruselHome,
//     ProductCarousel
  },
//   data() {
//     return {
//       foodAndBeverages: [
//         { id: 1, name: 'Producto 1', price: '$10', images: ['img1.jpg', 'img2.jpg'] },
//         { id: 2, name: 'Producto 2', price: '$15', images: ['img1.jpg', 'img2.jpg'] },
//         // Más productos
//       ],
//       healthAndMedicines: [
//         { id: 3, name: 'Producto 3', price: '$20', images: ['img1.jpg', 'img2.jpg'] },
//         { id: 4, name: 'Producto 4', price: '$25', images: ['img1.jpg', 'img2.jpg'] },
//         // Más productos
//       ]
//     };
//   }
 };
</script>