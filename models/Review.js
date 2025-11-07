module.exports = (sequelize, DataTypes) => {
    const Review = sequelize.define('Review', {
        id: {
            autoIncrement: true,
            allowNull: false,
            type: DataTypes.INTEGER,
            primaryKey: true
        },
        productId: {
            allowNull: false,
            type: DataTypes.INTEGER,
            field: 'product_id',
        },
        comment: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        rating: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
                max: 5
            }
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
            field: 'created_at'
        },
        updatedAt: {
            allowNull: true,
            type: DataTypes.DATE,
            field: 'updated_at'
        }

    }, {
        tableName: 'reviews',
        timestamps: false,
    });

    return Review;
} 