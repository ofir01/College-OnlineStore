module.exports = (sequelize, DataTypes) => {
    const Category = sequelize.define('Category', {
        id: {
            autoIncrement: true,
            primaryKey: true,
            type: DataTypes.INTEGER
        },
        name: {
            allowNull: false,
            type: DataTypes.STRING,
            primaryKey: true,
        }
        
    }, {
        tableName: 'category',
        timestamps: false
    });
    

    return Category;
}