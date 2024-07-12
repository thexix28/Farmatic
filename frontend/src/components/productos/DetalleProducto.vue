<!-- src/views/ProductDetail.vue -->
<template>

    <div class="container text-center mt-5">
        <div class="row">
            <div class="col div-img">
        <img :src="product.images" alt="Imagen del producto" class="img-fluid img">
    </div>
    <div class="col text-left">
      <div v-if="product">
        <h5 class="my-4">{{ product.name }}</h5>
        <p class="my-4"><b>${{ product.price }}</b></p>
        <p class="my-4"> {{ product.description }}</p>
        <div class=" mb-3">
            <button class="btn bg-primary mx-3 rounded-circle " type="button"  @click="decrementQuantity"> <font-awesome-icon icon="fa-solid fa-minus" style="color:#fff" class=""/></button>
        <input type="number" class="border rounded input-numero border-dark-subtle" v-model.number="quantity" min="1" readonly>
        <button class="btn bg-primary mx-3 rounded-circle" type="button" @click="incrementQuantity"><font-awesome-icon icon="fa-solid fa-plus" style="color:#fff" class=""/></button>
          </div>
        <button class="btn btn-primary mt-1 mx-2" @click="confirmAddToCart(product, quantity)">Agregar</button>
      </div>
      <div v-else>
        <p>Cargando detalles del producto...</p>
      </div>
     <div class="separador">

     </div>
    </div>
</div>
    </div>
  </template>
  

  <script>
  import Swal from 'sweetalert2';
  import { mapActions } from 'vuex';
  export default {
    name: 'DetalleProducto',
    data() {
      return {
        product: null,
        quantity: 1
      };
    },
    created() {
      this.fetchProductDetails();
    },
    methods: {
      ...mapActions('carro', ['addToCart']),
    toggleQuantityInput() {
      this.showQuantityInput = true},
      fetchProductDetails() {
        const productId = parseInt(this.$route.params.id);
        const allProducts = [
          { id: 1, name: 'Producto 1', price: 10, description: 'Descripción del Producto 1', images: '../../assets/1370270102coca-1024x445.jpg' },
          { id: 2, name: 'Producto 2', price: 15, description: 'Descripción del Producto 2', images: 'https://via.placeholder.com/1000x200.png?text=Producto+2' },
          { id: 3, name: 'Producto 3', price: 20, description: 'Descripción del Producto 3', images: 'https://via.placeholder.com/1000x200.png?text=Producto+3' },
          { id: 4, name: 'Producto 4', price: 25, description: 'Descripción del Producto 4', images: 'https://via.placeholder.com/1000x200.png?text=Producto+4' },
          { id: 5, name: 'Producto 5', price: 30, description: 'Descripción del Producto 5', images: 'https://via.placeholder.com/1000x200.png?text=Producto+5' },
          { id: 6, name: 'Producto 6', price: 35, description: 'Descripción del Producto 6', images: 'https://via.placeholder.com/1000x200.png?text=Producto+6' },
          { id: 7, name: 'Producto 7', price: 40, description: 'Descripción del Producto 7', images: 'https://via.placeholder.com/1000x200.png?text=Producto+7' },
          { id: 8, name: 'Producto 8', price: 45, description: 'Descripción del Producto 8', images: 'https://via.placeholder.com/1000x200.png?text=Producto+8' },
          { id: 9, name: 'Producto 9', price: 50, description: 'Descripción del Producto 9', images: 'https://via.placeholder.com/1000x200.png?text=Producto+9' },
          { id: 10, name: 'Producto 10', price: 55, description: 'Descripción del Producto 10', images: 'https://via.placeholder.com/1000x200.png?text=Producto+10' },
          { id: 11, name: 'Producto 11', price: 60, description: 'Descripción del Producto 11', images: 'https://via.placeholder.com/1000x200.png?text=Producto+11' },
          { id: 12, name: 'Producto 12', price: 5, description: 'Descripción del Producto 12', images: 'https://via.placeholder.com/1000x200.png?text=Producto+12' }
        ];
        this.product = allProducts.find(product => product.id === productId);
      },
      confirmAddToCart(product, quantity) {
      this.addToCart({ product, quantity });
      this.showQuantityInput = false;
      this.quantity = 1;

      // Mostrar alerta de éxito
      Swal.fire({
        title: '¡Éxito!',
        text: 'Su producto se ha añadido con éxito.',
        icon: 'success',
        confirmButtonText: 'Cerrar'
      });
    },
      incrementQuantity() {
        this.quantity++;
      },
      decrementQuantity() {
        if (this.quantity > 1) {
          this.quantity--;
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .div-img{
    width: 300px;
    height: 300px;
  }
  img{
    width: 300px;
    height: 300px;
  }

  .separador{
    height: 200px;
  }

  .text-left{
    text-align: left;
  }
  .input-numero{
  text-align: center;
  align-content: center;
  align-items: center;
  width: 35px;
  padding: 0;
  height:30px;
}
  </style>