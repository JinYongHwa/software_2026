<template>
    <v-container>
        <v-text-field label="글제목"></v-text-field>
        <v-textarea label="글내용"></v-textarea>
        <div class="text-center">
            <v-btn label="안녕" color="#ff5500">글쓰기</v-btn>
        </div>
    </v-container>
</template>
<script>
import MjcBtn from "@/components/MjcBtn.vue"

export default{
    components:{
        MjcBtn:MjcBtn
    }
}
</script>
<style></style>