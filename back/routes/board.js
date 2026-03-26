var express = require('express');
var router = express.Router();

router.post("/create",async(req,res)=>{
    var board=req.body  //http body 에 있는 글 내용
    console.log(board)
    var createdArticle=await Article.create(board)  //데이터베이스에 글 저장
    
    //결과 응답 보내기
    res.json({
        success:true,
        article:createdArticle      //데이터베이스에 저장된 article 응답으로 보내기
    })
})

router.get("/articles",async(req,res)=>{
    var limit=Number(req.query.limit||10)   //글 한번에 가져오는 갯수(기본값 10)
    var page=Number(req.query.page||1)      //보여줄 글 페이지 번호
    var offset=(page-1)*limit               //몇개를 skip 하고 보여줄건지

    var articles=await Article.findAll({
        offset:offset,      //몇개를 SKIP 하고 가져올건지
        limit:limit         //글 한번에 가져오는 갯수 제한
    })        //글 전체목록 가져오기
    res.json({
        success:true,
        articles:articles       //응답으로 글목록 보내기
    })
})
router.get("/article/:no",async(req,res)=>{
    var no=Number(req.params.no)
    console.log(typeof no)
    var article=await Article.findOne({
        where:{
            no:no       //no를 조건문에 넣음 where no=1
        }
    })
    res.json({
        success:true,
        article:article
    })
})

router.delete("/article/:no",async(req,res)=>{
    var no=Number(req.params.no)
    
    if(no){ //글번호가 있으면
        var article=await Article.findOne({
            where:{
                no:no
            }
        })
        if(!article){   //글이 없으면
            return res.json({
                success:false,
                message:"존재하지 않는 글입니다"
            })
        }
        await article.destroy()  //게시물 데이터베이스에서 삭제
        return res.json({
            success:true,
            message:"게시물이 삭제되었습니다"
        })
    }
    
    return res.json({
        success:false,
        message:"글 삭제에 실패하였습니다"
    })

})


module.exports=router