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

    //사용자 모델 만들기
    global.User=conn.define("User",{
        email:{
            type:DataTypes.STRING(50),
            allowNull:false,        //Null 값이 들어올수없게하기
            primaryKey:true         //기본키(식별자)로 쓰도록하기
        },
        name:{
            type:DataTypes.STRING(20),
            allowNull:false
        },
        password:{
            type:DataTypes.STRING(1000),
            allowNull:false
        },
        //가입일자
        joinDate:{
            type:DataTypes.DATE,
            defaultValue:DataTypes.NOW
        }

    })
    //User:Article 1:N
    User.hasMany(Article,{
        as:"articles",
        foreignKey:"writerId",
        constraints:false
    })
    //Article 은 작성자를 포함하고있다
    Article.belongsTo(User,{
        as:"writer",
        foreignKey:"writerId",
        constraints:false
    })



    //연결된 데이터베이스하고 동기화
    await conn.sync({
        alter:true
    })
}

module.exports=initModel