<template>
    <div class="container mt-5">
      <h3 class="my-4">Añadir Nuevo Producto</h3>
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="productName" class="form-label">Nombre del Producto</label>
          <input type="text" class="form-control" id="productName" v-model="productName" required>
        </div>
        <div class="mb-3">
          <label for="productDescription" class="form-label">Descripción</label>
          <textarea class="form-control" id="productDescription" v-model="productDescription" required></textarea>
        </div>
        <div class="mb-3">
          <label for="productPrice" class="form-label">Precio</label>
          <input type="number" class="form-control" id="productPrice" v-model="productPrice" required>
        </div>
        <div class="mb-3">
          <label for="productImage" class="form-label">Imagen</label>
          <input type="file" class="form-control" id="productImage" @change="handleFileChange" accept="image/*">
        </div>
        <button type="submit" class="btn mt-3 btn-primary">Añadir Producto</button>
      </form>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AnadirProducto',
    data() {
      return {
        productName: '',
        productDescription: '',
        productPrice: '',
        productImage: null // Usaremos null para almacenar el archivo de imagen
      };
    },
    methods: {
      handleSubmit() {
        // Aquí deberías manejar la lógica para añadir el producto
        // Por ejemplo, podrías enviar una solicitud a una API o actualizar el estado global
        console.log('Producto añadido:', {
          name: this.productName,
          description: this.productDescription,
          price: this.productPrice,
          image: this.productImage // Aquí podrías enviar la imagen al servidor
        });
        // Limpiar los campos del formulario después de añadir el producto
        this.productName = '';
        this.productDescription = '';
        this.productPrice = '';
        this.productImage = null;
      },
      handleFileChange(event) {
        const file = event.target.files[0];
        if (file) {
          this.productImage = file;
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .container {
    max-width: 600px;
  }
  
  #productDescription {
    resize: none;
    height: 100px;
  }
  
  </style>
  