// // server file
//  const express=require('express');
// const app=new express();
// const PORT=3000;
// require('./connection')
// const productData=require('./model/productData')
// // api to read the data
// app.get(`/products`,async(req,res)=>{
//     const data=productData.find();
//     res.send(data);
// });
// // SERVER IN LISENTING MODE
// app.listen(PORT,()=>{
//     console.log(`server is listening at port number ${PORT}`)
// })
const express = require('express');
const app = express();

const PORT = 3000;


require('./connection');

const productData = require('./model/productData');

// API to read data
app.get('/products', async (req, res) => {
    try {
        const data = await productData.find();
        res.send(data);
    } catch (err) {
        res.status(500).send("Error fetching data");
    }
});
//API FOR CREATING NEW DOCUMENT
app.post('/new product',async(req,res)=>{
    var item=req.body;
    const data=await productData(item)
    const savedItem=data.save();
    res.send("post successfull")
});     
// Server listening
app.listen(PORT, () => {
    console.log(`Server is listening at port number ${PORT}`);
});