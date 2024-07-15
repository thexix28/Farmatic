<template>
  <div  class="carousel slide" :id = "idCarrusel"  data-bs-ride="carousel">
    <div class="carousel-inner">
      <div class="carousel-item" :class="{ active: index === 0 }" v-for="(group, index) in productGroups" :key="index">
        <div class="row">
          <div class="col-md-4" v-for="product in group" :key="product.id">
            <ItemProducto :product="product" @add-to-cart="addToCart" />
          </div>
        </div>
      </div>
    </div>
    <button class="carousel-control-prev" style="width: 5%;" type="button" :data-bs-target="'#'+idCarrusel" data-bs-slide="prev">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" style="width: 5%;" type="button" :data-bs-target="'#'+idCarrusel" data-bs-slide="next">
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Next</span>
    </button>
  </div>
</template>

<script>
import ItemProducto from '../productos/ItemProducto.vue';

export default {
  name: 'ProductoCarrusel',
  props: {
    products: {
      type: Array,
      required: true
    },
    idCarrusel: {
      type: String,
      required: true
    }
  },
  components: {
    ItemProducto
  },
  computed: {
    productGroups() {
      return this.products.reduce((acc, product, index) => {
        const groupIndex = Math.floor(index / 3);
        if (!acc[groupIndex]) {
          acc[groupIndex] = [];
        }
        acc[groupIndex].push(product);
        return acc;
      }, []);
    },
    carouselId() {
      return 'productCarousel' + this._uid;
    }
  },
  methods: {
    addToCart(product) {
      this.$emit('add-to-cart', product);
    }
  }
};
</script>
<style scoped>


.carousel .carousel-control-prev-icon,
.carousel .carousel-control-next-icon {
  filter: invert(100%); /* Makes the icons a bit gray */
}
</style>
