const express = require('express')
const { pending_controller } = require('../../controllers')
const router= express.Router()
router.post('/',pending_controller.creatingpendingbookingcontroller)
router.get('/:id',pending_controller.getpendingbookingcontrollerbyid)
module.exports=router