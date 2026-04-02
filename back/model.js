const { Sequelize, DataTypes } = require('sequelize');


async function initModel(conn){
    global.Article=conn.define("Article",{
        //글번호
        no:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },

        //글제목
        title:{
            type:DataTypes.STRING(500)
        },
        //글 본문
        body:{
            type:DataTypes.TEXT
        },
        //작성자 이름
        writerName:{
            type:DataTypes.STRING(20)
        },
        //작성 시간
        writeDate:{
            type:DataTypes.DATE,
            defaultValue:DataTypes.NOW
        },
        //조회수
        hits:{
            type:DataTypes.BIGINT,
            defaultValue:0
        }
    })
    //연결된 데이터베이스하고 동기화
    await conn.sync({
        alter:true
    })
}

module.exports=initModel