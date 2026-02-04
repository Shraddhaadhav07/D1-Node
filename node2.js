const http=require('http')
const app=http.createServer((request, Response)=>{
    Response.write("Hello")
    Response.end()
})


const PORT=1000
const HOST='127.0.0.1'

app.listen(PORT, HOST,()=>{
    console.log("server is successfully running");
    
})

