const crudrepository = require("./crudrepo");
const {Confirmed_Bookings}=  require("../models")
class confirmbooking_repo extends crudrepository{
    
    constructor(){
        super(Confirmed_Bookings)
    }
}
module.exports=confirmbooking_repo