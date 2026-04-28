'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Pending_Bookings extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Pending_Bookings.init({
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
    problemdescription:{
      type:DataTypes.TEXT,
     
    },
    address:{
      type:DataTypes.TEXT,
      allowNull:false
    }
  }, {
    sequelize,
    modelName: 'Pending_Bookings',
  });
  return Pending_Bookings;
};