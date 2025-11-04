'use strict';

const categories = require('../data/category.json');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const data = categories.map(c => ({
      id: c.id,
      name: c.name
    }));

    await queryInterface.bulkInsert('Category', data, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Category', null, {});
  }
};
