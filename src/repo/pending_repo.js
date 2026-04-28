const crudrepository = require("./crudrepo");
const {Pending_Bookings} = require("../models")
class pending_repo extends crudrepository{
    constructor(){
        super(Pending_Bookings)
    }
}
module.exports=pending_repo