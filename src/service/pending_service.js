const { default: axios } = require("axios")
const { sequelize } = require("../models")
const {pending_repo} = require("../repo/index")
const {bookingemail} = require("../utils/index")
const pending_repo_service =new pending_repo()
async function creatependingbookingservice(data){
    data.req_date=new Date()
    console.log(data.req_date)
    try {
        console.log(data)

        const response = await pending_repo_service.create(data)
        if(response){
            console.log(response)
            const email = await  bookingemail.sendBookingEmail(data.serviceemail,data.username,data.phonenumber,data.useremail,response.dataValues.id,data.user_id,data.req_date)
            if(email.success===true){
                return response
            }
        }
    } catch (error) {
        throw error
    }
}
async function getpendingservicebyid(data){
    const transaction = await sequelize.transaction()
    console.log('this from the pending controller we are await and the data is',data)
    try {
        const response = await pending_repo_service.getbyid(data,{transaction:transaction})
        if(response){
            
            const confirm_data = await axios.post('http://localhost:9002/api/v1/confirm',{
                data:response.dataValues
            })
            const service_connects_data = await axios.get(`http://localhost:9001/api/v1/serviceconnect/${confirm_data.data.data.serviceconnects_id}`)
            
            if(confirm_data){
                console.log(confirm_data ,'this is from the inside the confirm_data')
                const callingotpservice= await axios.post('http://localhost:9003/api/v1/otp',{
                    bookingId:confirm_data.data.data.id,
                    service_id:service_connects_data.data.service_id,
                    bookingDate:confirm_data.data.data.req_date
                })
                const deletedata= await  pending_repo_service.destroy({id:data},{transaction:transaction})
                if(deletedata){
                    await transaction.commit()
                    console.log('successfully confimred the transaction')
                    console.log(deletedata)
                    return {
                        'simple msg':'succesfully completed the transaction'
                    }
                }
                await transaction.rollback()
            }
        }
    } catch (error) {
        await transaction.rollback()
        throw error
    }
}

module.exports={
    creatependingbookingservice,
    getpendingservicebyid,
    

}   