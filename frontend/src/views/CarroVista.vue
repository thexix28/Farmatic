<template>
  <div class="container mt-5">
    <h2 class="mb-4">Carrito de Compras</h2>
    <div v-if="cartItems.length === 0" class="text-center carro-vacio">
      <p class="m-5">Tu carrito está vacío.</p>
    </div>
    <div v-else class="row">
      <div class="col-md-8">
        <div v-for="item in cartItems" :key="item.pk_producto" class="cart-item mb-3 p-2 d-flex align-items-center">
          <img :src="`http://localhost:3000/uploads/${item.imagen}`" :alt=item.nombre class="product-image" />
          <div class="product-details d-flex align-items-center justify-content-between flex-grow-1 mx-3">
            <div>
              <h5 class="product-name mx-2 my-2">{{ item.nombre }}</h5>
              <p class="product-price mx-2 my-2">Precio: ${{ item.precio }}</p>
              <p class="product-quantity mx-2 my-2">Cantidad: {{ item.quantity }}</p>
            </div>
            <button class="btn btn-danger mx-2 my-0" @click="confirmRemoveFromCart(item.pk_producto)">
              <font-awesome-icon icon="fa-solid fa-trash" />
            </button>
          </div>
        </div>
      </div>
      <div class="col-md-4">
      
        <TransferenciaModal ref="transferenciaModal"  />
        <div class="card p-3">
          <h3 class="my-2">Tu Pedido</h3>
          <h4 class="my-2">Total: ${{ cartTotal }}</h4>
          <button class="btn btn-primary mt-3" data-bs-toggle="modal" data-bs-target="#transferenciaModal">Pagar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Swal from 'sweetalert2';


import TransferenciaModal from '../components/modal/TransferenciaModal.vue';

export default {
  components: {

    TransferenciaModal
  },
  computed: {
    ...mapGetters('carro', ['cartItems', 'cartTotal'])
  },
  methods: {
    ...mapActions('carro', ['removeFromCart', 'clearCart']),
    
    confirmRemoveFromCart(itemId) {
  Swal.fire({
    title: '¿Estás seguro?',
    text: "¿Quieres eliminar este producto del carrito?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      this.removeFromCart(itemId);
      Swal.fire({
        title: 'Eliminado',
        text: 'El producto ha sido eliminado del carrito.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      });
    }
  });
}
  }
}
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 5px;
}

.product-image {
  width: 100px;
  height: 100px;
  margin-right: 20px;
}

.product-details {
  display: flex;
  align-items: center;
  width: 100%;
}

.carro-vacio {
  height: 300px;
  align-content: center;
}

.product-name, .product-price, .product-quantity {
  margin-right: 10px;
}

.card {
  margin-bottom: 20px;
}
</style>
