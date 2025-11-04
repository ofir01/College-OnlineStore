const { Product, ProductImages, ProductCategories, Category } = require('../models');


const ProductPage = async (req, res) => {

    try {
        const products = await Product.findOne({
            where: { id: req.params.productId },
            include: [
                {
                    model: ProductImages,
                    required: false,
                    attributes: ['url'],
                    as: 'images'
                },
                {
                    model: ProductCategories,
                    required: false,
                    attributes: ['category_id'],
                    as: 'ProductCategories',
                    include: [
                        {
                            model: Category,
                            required: false,
                            attributes: ['id', 'name'],
                            as: 'Category'
                        }
                    ]
                }
            ]
        });



        //console.log(products.toJSON().ProductCategories[0].category_id);

        let otherProducts = await Product.findAll({
            raw: true,
            where: { id: products.toJSON().ProductCategories[0].category_id },
            include: [{ model: ProductImages, required: false, attributes: ['url'], as: 'images' }]
        });

        otherProducts = otherProducts.map(p => ({
            ...p,
            url: p['images.url']
        }))

        res.render('product-details', { productsData: products.toJSON(), otherProducts });
      //  console.log(otherProducts);

    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }





};



const showProducts = (request, response) => {
    response.write('This is products page!');
    response.end();
}




module.exports = {
    ProductPage,
    showProducts
}