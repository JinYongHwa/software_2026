<template>
  <v-app>
    <mjc-header></mjc-header>
    <v-main>
      <router-view/>
    </v-main>
  </v-app>
</template>

<script>
import MjcHeader from "@/components/MjcHeader.vue"
export default {
  name: 'App',
  components:{
    MjcHeader
  },  
  data: () => ({
    //
  }),
}
</script>
