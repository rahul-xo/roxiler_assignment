import app from './src/app.js'
const PORT=3000;


async function startServer(){
try {
    app.listen(PORT,()=>{
        console.log(`server started listening on port ${PORT}`);
    })
} catch (error) {
    console.log(`server fail to start : ${error}`);
}
}

startServer();