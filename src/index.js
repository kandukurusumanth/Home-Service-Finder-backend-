const express  =  require('express')
const { server } = require('./config')
const api = require('./routers/index')
const app = express()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api',api)
app.listen(server.PORT,()=>{
    console.log(`listening to port ${server.PORT}`)
})
