<template>
    <v-container>
        <h1>{{ article.title }}</h1>
        <div class="writer">{{ article.writerName }}</div>
        <p>{{ article.body }}</p>
    </v-container>
</template>
<script>
export default {
    data(){
        return {
            article:{
                title:"111",
                body:"222",
                writerName:"333"
            }
        }
    }
}
</script>