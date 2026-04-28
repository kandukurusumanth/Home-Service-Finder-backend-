const { pending_service } = require("../service");

async function creatingpendingbookingcontroller(req,res){
    try {
        
        
        const data = await pending_service.creatependingbookingservice({
            
            serviceemail:req.body.serviceemail,
            username:req.body.username,
            phonenumber:req.body.phonenumber,
            user_id:req.body.user_id,
            useremail:req.body.useremail,
            serviceconnects_id:req.body.serviceconnects_id,
            req_date:req.body.req_date,
            problemdescription:req.body.problemdescription,
            address:req.body.address

        })
        return res.status(200).json(data)
    } catch (error) {
        console.log(error)
        return res.status(500).json(error)
    }
}
async function getpendingbookingcontrollerbyid(req,res){
    try {
        const data = await pending_service.getpendingservicebyid(req.params.id)
        return data
    } catch (error) {
        throw error
    }
}
module.exports={
    creatingpendingbookingcontroller,
    getpendingbookingcontrollerbyid
}