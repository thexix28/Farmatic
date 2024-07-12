<!-- src/views/Home.vue -->
<template>
  <div>
    <CarruselHome />
    <div class="section m-5">
      <h3>Comidas y Bebidas</h3>
      <ProductoCarrusel :products="foodAndBeverages" :idCarrusel="ids[0]" />
    </div>
    <div class="section m-5">
      <h3>Salud y Medicamentos</h3>
      <ProductoCarrusel :products="healthAndMedicines" :idCarrusel="ids[1]" />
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
  },
  data() {
    return {
      foodAndBeverages: [
        { id: 1, name: 'Producto 1', price: 10, description: 'Descripción del Producto 1', images: '../../assets/1370270102coca-1024x445.jpg' },
        { id: 2, name: 'Producto 2', price: 15, description: 'Descripción del Producto 2', images: 'https://via.placeholder.com/1000x200.png?text=Producto+2' },
        { id: 3, name: 'Producto 3', price: 20, description: 'Descripción del Producto 3', images: 'https://via.placeholder.com/1000x200.png?text=Producto+3' },
        { id: 4, name: 'Producto 4', price: 25, description: 'Descripción del Producto 4', images: 'https://via.placeholder.com/1000x200.png?text=Producto+4' },
        { id: 5, name: 'Producto 5', price: 30, description: 'Descripción del Producto 5', images: 'https://via.placeholder.com/1000x200.png?text=Producto+5' },
        { id: 6, name: 'Producto 6', price: 35, description: 'Descripción del Producto 6', images: 'https://via.placeholder.com/1000x200.png?text=Producto+6' },
      ],
      healthAndMedicines: [
        { id: 7, name: 'Producto 7', price: 40, description: 'Descripción del Producto 7', images: 'https://via.placeholder.com/1000x200.png?text=Producto+7' },
        { id: 8, name: 'Producto 8', price: 45, description: 'Descripción del Producto 8', images: 'https://via.placeholder.com/1000x200.png?text=Producto+8' },
        { id: 9, name: 'Producto 9', price: 50, description: 'Descripción del Producto 9', images: 'https://via.placeholder.com/1000x200.png?text=Producto+9' },
        { id: 10, name: 'Producto 10', price: 55, description: 'Descripción del Producto 10', images: 'https://via.placeholder.com/1000x200.png?text=Producto+10' },
        { id: 11, name: 'Producto 11', price: 60, description: 'Descripción del Producto 11', images: 'https://via.placeholder.com/1000x200.png?text=Producto+11' },
        { id: 12, name: 'Producto 12', price: 65, description: 'Descripción del Producto 12', images: 'https://via.placeholder.com/1000x200.png?text=Producto+12' },
      ],
      ids : ['foodCarousel','healthCarousel']
    };
  },
  methods: {
    addToCart(product) {
      // Lógica para agregar al carrito
      console.log('Producto agregado al carrito:', product);
    }
  }
};
</script>

<style scoped>
.section {
  margin: 20px 0;
}
</style>
