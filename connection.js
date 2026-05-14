const mongoose=require('mongoose');
mongoose.connect('mongodb://spiderman200:TobeYmaQUiRe@ac-gbwyjdc-shard-00-00.p0fbkss.mongodb.net:27017,ac-gbwyjdc-shard-00-01.p0fbkss.mongodb.net:27017,ac-gbwyjdc-shard-00-02.p0fbkss.mongodb.net:27017/productDB?ssl=true&replicaSet=atlas-tzmm0w-shard-0&authSource=admin&appName=Cluster0')
.then((res)=>{
    console.log("connection successfull")
})
.catch((err)=>{console.log("connection failed")}
)