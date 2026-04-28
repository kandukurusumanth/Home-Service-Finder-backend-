'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Confirmed_Bookings', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull:false
      },
      serviceconnects_id: {
        type: Sequelize.INTEGER,
        allowNull:false
      },
      req_date: {
        type: Sequelize.DATE,
        allowNull:false
      },
      problemdescription: {
        type: Sequelize.TEXT,
      },
      status: {
        type: Sequelize.ENUM('BOOKED','COMPLETED'),
        defaultValue:'BOOKED'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      address:{
        type:Sequelize.TEXT,
        allowNull:false
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Confirmed_Bookings');
  }
};