const express  = require('express')
const router = express.Router()
const pendingrouter = require('./pending_router')
const confirmrouter= require('./confirm_router')
router.use('/pending',pendingrouter)
router.use('/confirm',confirmrouter)
module.exports=router