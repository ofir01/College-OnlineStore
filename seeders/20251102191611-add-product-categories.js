'use strict';
const ProductCategories = require('../data/productCategories.json');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const data = ProductCategories.map(c => ({
      product_id: c.productId,
      category_id: c.categoryId
    }));

   
    await queryInterface.bulkInsert('ProductCategories', data, {});
   
  },

  async down (queryInterface, Sequelize) {
       await queryInterface.bulkDelete('ProductCategories', null, {});
  }
};


