'use strict';
/** @type {import('sequelize-cli').Migration} */
const { DataTypes } = require('sequelize');

module.exports = {
  async up(queryInterface) {
    await queryInterface.createTable('ProductCategories', {
      productId: {
        allowNull: false,
        type: DataTypes.INTEGER,
        field: 'product_id',
        //primaryKey: true
      },
      categoyId: {
        type: DataTypes.STRING,
        field: 'category_id',
        allowNull: false,
        //primaryKey: true
      },

    },{
        tableName: 'Product_categories'
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ProductCategories');
  }
};