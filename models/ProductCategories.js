module.exports = (sequelize, DataTypes) => {
    const ProductCategories = sequelize.define('ProductCategories', {
        productId: {
            allowNull: false,
            type: DataTypes.INTEGER,
            primaryKey: true,
            field: 'product_id',
        },
        categoryId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'category_id',
        },
    }, {
        tableName: 'Productcategories',
        timestamps: false
    });




    ProductCategories.associate = (models) => {
        ProductCategories.belongsTo(models.Category, { foreignKey: 'category_id', as: 'Category' });
    };


    return ProductCategories;
}