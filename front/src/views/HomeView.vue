<template>
  <div>
    <div class="text-right">
      <v-btn color="primary" @click="moveWrite()">글쓰기</v-btn>
    </div>
    
    <table class="table">
      <thead>
        <tr>
          <th width="100px">글번호</th>
          <th>글제목</th>
          <th width="200px">작성시간</th>
          <th width="100px">조회수</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="article in articleList">
          <td class="text-center">{{ article.no }}</td>
          <td>{{ article.title }}</td>
          <td class="text-center">{{ article.date }}</td>
          <td class="text-center">{{ article.hits }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script>
export default{
  data(){
    return {
      articleList:[
        {no:1,title:"글제목",date:"2026-03-12 11:11",hits:10},
        {no:2,title:"글제목",date:"2026-03-12 11:11",hits:10},
        {no:3,title:"글제목",date:"2026-03-12 11:11",hits:10},
        {no:4,title:"글제목",date:"2026-03-12 11:11",hits:10},
        {no:5,title:"글제목",date:"2026-03-12 11:11",hits:10},
      ]
    }
  },
  methods:{
    moveWrite(){
      this.$router.push("/write") 
    }
  }
}
</script>
<style lang="less">
.table{
  width:100%;
  border-collapse: collapse;
  thead{
    th{   //.table>thead>th
      background:#eee;
      padding:12px 4px;
    }
  }
  tbody{
    tr{
      border-bottom:1px solid #eee;
      &:hover{
        background:#eee;
        cursor:pointer;
      }
      td{
        padding:8px;
      }
    }
    
  }
}

</style>