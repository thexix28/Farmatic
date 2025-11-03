<template>
  <div class="modal fade" id="transferenciaModal" tabindex="-1" aria-labelledby="transferenciaModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="transferenciaModalLabel">Datos de Transferencia</h5>
          <button type="button" class="btn-close" @click="closeModal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <div class="text-center">
            <img src="../../assets/R.png" alt="Imagen de Transferencia" class="img-fluid imagen-banco mb-3">
          </div>
          <div class="d-flex justify-content-between">
            <p>Número de Teléfono:</p>
            <b class="text-right">0414 1865789</b>
          </div>
          <div class="d-flex justify-content-between">
            <p>C.I:</p>
            <b class="text-right">30.030.833</b>
          </div>
          <form @submit.prevent="submitTransferData">
            <div class="mb-3">
              <input type="text" id="bank" class="form-control" v-model="bank" placeholder="Banco" required>
              <small v-if="!validBank" class="text-danger">El banco debe tener al menos 4 caracteres.</small>
            </div>
            <div class="mb-3">
              <input type="text" id="phone" class="form-control" v-model="phone" placeholder="Teléfono" required>
              <small v-if="!validPhone" class="text-danger">El teléfono debe tener 11 dígitos numéricos.</small>
            </div>
            <div class="mb-3">
              <input type="text" id="digits" class="form-control" v-model="transferDigits" placeholder="Últimos 4 dígitos" required>
              <small v-if="!validDigits" class="text-danger">Por favor, ingresa 4 dígitos numéricos válidos.</small>
            </div>
            <div class="mb-3">
              <input type="text" id="address" class="form-control" placeholder="Dirección" v-model="address" required>
              <small v-if="!validAddress" class="text-danger">La dirección debe tener más de 6 caracteres.</small>
            </div>
            <div v-if="errorMessage" class="text-danger mb-3">{{ errorMessage }}</div>
            <button type="submit" class="btn btn-primary">Confirmar</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      transferDigits: '',
      address: '',
      bank: '',
      phone: '',
      validDigits: true,
      validAddress: true,
      validBank: true,
      validPhone: true,
      errorMessage: '' // Variable para almacenar el mensaje de error
    };
  },
  computed: {
    cartItems() {
      return this.$store.getters['carro/cartItems'];
    },
    isAuthenticated() {
      return this.$store.getters['autenticacion/isAuthenticated'];
    }
  },
  methods: {
    clearCart() {
      this.$store.dispatch('carro/clearCart');
    },
    async submitTransferData() {
      const digits = String(this.transferDigits).trim();
      this.validDigits = digits.length === 4 && /^\d+$/.test(digits);
      this.validAddress = this.address.length > 6;
      this.validBank = this.bank.length >= 4;
      this.validPhone = /^\d{11}$/.test(this.phone);

      if (this.validDigits && this.validAddress && this.validBank && this.validPhone) {
        if (!this.isAuthenticated) {
          this.errorMessage = 'Debes iniciar sesión para realizar un pedido.';
          return;
        }

        try {
          const token = this.$store.state.autenticacion.token;
          await axios.post('http://localhost:3000/api/pedidos', {
            productos: this.cartItems,
            codigo_referencia: this.transferDigits,
            direccion: this.address,
            banco: this.bank,
            telefono: this.phone
          }, {
            headers: {
              Authorization: `Bearer ${token}`
            },
            withCredentials: true
          });

          this.clearCart();
          this.closeModal();
        } catch (error) {
          this.errorMessage =  'Este codigo ya fue usado.';
        }
      }
    },
    closeModal() {
      const modal = document.getElementById('transferenciaModal');
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('style', 'display: none');
      document.body.classList.remove('modal-open');
      const modalBackdrop = document.getElementsByClassName('modal-backdrop')[0];
      if (modalBackdrop) {
        document.body.removeChild(modalBackdrop);
      }
    }
  }
};
</script>

<style scoped>
.imagen-banco {
  width: 150px;
}
.text-right {
  text-align: right;
}
</style>
