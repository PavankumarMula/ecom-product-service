// import Prisma 
const prisma = require ('../config/prisma');

const createProduct  = async (req, res) => {
    try {
        const data = req.body;
        const {colors,images} = data;
        if (!colors || !Array.isArray(colors) || colors.length === 0) {
            return res.status(400).json({ error: 'Colors is required and should be a non-empty array' });
        }
        
        if(typeof images !== "object"){
            return res.status(400).json({ error: 'Images should be an object' });
        }

        const missingColors =   colors.filter(c => !images[c]);
        if (missingColors.length > 0) {
            return res.status(400).json({ error: `Missing images for colors: ${missingColors.join(', ')}` });
        }

        const product = await prisma.product.create({
            data
        });
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getProducts = async (req, res) => {
  try {

    const {
      category,
      sort,
      page = 1,
      limit = 10
    } = req.query;

    // ✅ Pagination
    const skip = (Number(page) - 1) * Number(limit);

    // ✅ Sorting
    const orderBy = (() => {

      switch (sort) {

        case 'newest':
          return { createdAt: 'desc' };

        case 'oldest':
          return { createdAt: 'asc' };

        case 'asc':
          return { price: 'asc' };

        case 'desc':
          return { price: 'desc' };

        default:
          return { createdAt: 'desc' };
      }

    })();

    // ✅ Filtering
    const where = category
      ? {
          category: {
            slug: category
          }
        }
      : {};

    // ✅ Fetch products
    const products = await prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: Number(limit),

      include: {
        category: {
          select: {
            name: true,
            slug: true
          }
        }
      }
    });

    // ✅ Total count (important for frontend pagination)
    const totalProducts = await prisma.product.count({
      where
    });

    return res.status(200).json({
      success: true,

      pagination: {
        total: totalProducts,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(totalProducts / limit)
      },

      data: products
    });

  } catch (error) {

    console.error(error.message);

    return res.status(500).json({
      success: false,
      message: 'Internal Server Error'
    });
  }
};
// get product by id
const getProductById  = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await prisma.product.findUnique({
            where: { id: parseInt(id) },
            include: {
                category: true
            }
        });
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// update product
const updateProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const updatedProduct = await prisma.product.update({
      where: {
        id: Number(id)
      },
      data: req.body,
      include: {
        category: true
      }
    });

    return res.status(200).json({
      success: true,
      data: updatedProduct
    });

  } catch (err) {

    console.error(err.message);

    return res.status(500).json({
      success: false,
      message: 'Internal Server Error'
    });
  }
};

// delete product
const deleteProduct  = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.product.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }       
}

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
}