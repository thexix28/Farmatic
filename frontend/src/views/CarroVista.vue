<template>
  <div class="container mt-5">
    <h2 class="mb-4">Carrito de Compras</h2>
    <div v-if="cartItems.length === 0" class="text-center carro-vacio">
      <p class="m-5">Tu carrito está vacío.</p>
    </div>
    <div v-else class="row">
      <div class="col-md-8">
        <div v-for="item in cartItems" :key="item.pk_producto" class="cart-item mb-3 p-2 d-flex align-items-center">
          <img :src="`http://localhost:3000/uploads/${item.imagen}`" :alt="item.nombre" class="product-image" />
          <div class="product-details d-flex align-items-center justify-content-between flex-grow-1 mx-3">
            <div>
              <h5 class="product-name mx-2 my-2">{{ item.nombre }}</h5>
              <p class="product-price mx-2 my-2">Precio: ${{ item.precio }}</p>
            </div>
            <div class="d-flex align-items-center mx-2 my-2">
              <button class="btn bg-primary mx-2 rounded-circle" type="button" @click="decrementQuantity(item.pk_producto)">
                <font-awesome-icon icon="fa-solid fa-minus" style="color:#fff" />
              </button>
              <input type="number" class="border rounded input-numero border-dark-subtle" :value="item.quantity" readonly>
              <button class="btn bg-primary mx-2 rounded-circle" type="button" @click="incrementQuantity(item.pk_producto)">
                <font-awesome-icon icon="fa-solid fa-plus" style="color:#fff" />
              </button>
            </div>
            <button class="btn btn-danger mx-2 my-0" @click="removeFromCart(item.pk_producto)">
              <font-awesome-icon icon="fa-solid fa-trash" />
            </button>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <TransferenciaModal ref="transferenciaModal" />
        <div class="card p-3">
          <h3 class="my-2">Tu Pedido</h3>
          <h4 class="my-2">Total: ${{ cartTotal }}</h4>
          <button class="btn btn-primary mt-3" data-bs-toggle="modal" data-bs-target="#transferenciaModal">Pagar</button>
        </div>
      </div>
    </div>
    <!-- Componente de notificación -->
    <div v-if="notification.message" :class="['notification', notification.type]">
      <p>{{ notification.message }}</p>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import TransferenciaModal from '../components/modal/TransferenciaModal.vue';

export default {
  components: {
    TransferenciaModal
  },
  computed: {
    ...mapGetters('carro', ['cartItems', 'cartTotal'])
  },
  data() {
    return {
      notification: {
        type: '',
        message: ''
      }
    };
  },
  methods: {
    ...mapActions('carro', ['removeFromCart', 'incrementQuantity', 'decrementQuantity']),
    async removeFromCart(itemId) {
      try {
        await this.$store.dispatch('carro/removeFromCart', itemId);
        this.notification = {
          type: 'success',
          message: 'El producto ha sido eliminado del carrito.'
        };
        // Ocultar notificación después de 3 segundos
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      } catch (error) {
        this.notification = {
          type: 'error',
          message: 'Error al eliminar el producto. Inténtalo de nuevo más tarde.'
        };
        // Ocultar notificación después de 3 segundos
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      }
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

.product-name, .product-price {
  margin-right: 10px;
}

.input-numero {
  width: 50px;
  text-align: center;
}

.card {
  margin-bottom: 20px;
}

.notification {
  padding: 15px;
  border-radius: 5px;
  color: white;
  position: fixed;
  bottom: 10px;
  right: 10px;
  z-index: 1050;
}

.notification.success {
  background-color: #28a745;
}

.notification.error {
  background-color: #dc3545;
}
</style>
