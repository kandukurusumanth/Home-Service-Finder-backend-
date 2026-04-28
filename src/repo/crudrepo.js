class crudrepository{
    constructor(model){
        this.model=model
    }
    async  create(data) {
        try {
            const response = await this.model.create(data);
            return response;
        } catch (error) {
            throw error
        }
        
    }
    async update(updationvalue,data){
        try {
            
            
            const response = await this.model.update(
                    data
                ,
                    {
                        where:updationvalue
                    }
                );
            
            return response
        } catch (error) {
            throw error
            
        }
    }
    async destroy(data){
        try {
            const response =await this.model.destroy({
                where:data
            });
            return response
        } catch (error) {
            throw error
        }
    }
    async getbyid(data){
        try {
            const response = await this.model.findByPk(data);
            return response;
        } catch (error) {
            return error
            
        }

    }
    async getall(){
        try {
           
            const response = await this.model.findAll();
            
            return response;

        } catch (error) {
            throw error;
            
        }
    }
   
}
module.exports=crudrepository