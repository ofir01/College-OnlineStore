'use strict';
const productImageData = require('../data/productImages.json');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    const data = [];
    for(var item of productImageData){
        const singleProductData = item.images.map(url => ({product_id: item.productId, url}));
        data.push(...singleProductData);
    }

    await queryInterface.bulkInsert('ProductImages', data, {});
   
  },

  async down (queryInterface, Sequelize) {
       await queryInterface.bulkDelete('productimages', null, {});
  }
};
