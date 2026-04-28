const { sequelize } = require('../models')
const {confirm_repo} = require('../repo/index')
const confirmservice = new confirm_repo()
async function createconfirmbookingservice(data){
    
    try {
        const {id,...alldata} = data.data
        const confirm_data = await confirmservice.create(alldata)
        return confirm_data
    } catch (error) {
        throw error
    }
}
async function updatingbookingservice(updationvalue){
    try {
        const response = await confirmservice.update(updationvalue,{status:'COMPLETED'})
        return response
    } catch (error) {
        
    }
}
module.exports={
    createconfirmbookingservice,
    updatingbookingservice
}