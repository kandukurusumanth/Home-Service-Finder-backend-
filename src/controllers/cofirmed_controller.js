const { confirm_service } = require("../service");
const { success ,errorres} = require("../utils");

async function createbookingcontroller(req,res){
    try {
        
        const bookingdata = await confirm_service.createconfirmbookingservice({
            data:req.body.data
        });
        success.data=bookingdata
        return res.status(200).json(success)
    } catch (error) {
        errorres.error=error
        return res.status(500).json(errorres)
    }
}
async function updatebookingcontroller(req,res){
    try {
        const response = await confirm_service.updatingbookingservice({id:req.params.id})
        success.data=response
        return res.status(200).json(response)
    } catch (error) {
        throw error
    }
}
module.exports={
    createbookingcontroller,
    updatebookingcontroller
}