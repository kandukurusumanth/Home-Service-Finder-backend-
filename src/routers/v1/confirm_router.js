const { confirm_controller } = require('../../controllers')

const router = require('express').Router()
router.post('/',confirm_controller.createbookingcontroller)
router.put('/:id',confirm_controller.updatebookingcontroller)
module.exports=router
