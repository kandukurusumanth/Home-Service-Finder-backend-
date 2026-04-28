'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Confirmed_Bookings extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Confirmed_Bookings.init({
    user_id: {
      type:DataTypes.INTEGER,
      allowNull:false
    },
    serviceconnects_id: {
      type:DataTypes.INTEGER,
      allowNull:false
    },
    req_date: {
      type:DataTypes.DATE,
      allowNull:false
    },
    problemdescription: {
      type:DataTypes.TEXT,
      
    },
    status: {
      type:DataTypes.ENUM('BOOKED','COMPLETED'),
      allowNull:false,
      defaultValue:'BOOKED'
    
    },
    address:{
      type:DataTypes.TEXT,
      allowNull:false
    }
  }, {
    sequelize,
    modelName: 'Confirmed_Bookings',
  });
  return Confirmed_Bookings;
};