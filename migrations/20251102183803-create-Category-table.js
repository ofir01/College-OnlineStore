'use strict';
/** @type {import('sequelize-cli').Migration} */
const { DataTypes } = require('sequelize');


module.exports = {
  async up(queryInterface) {
    await queryInterface.createTable('Category', {
      id: {
        allowNull: false,
        type: DataTypes.INTEGER,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Category');
  }
};