// import Prisma 
const prisma = require ('../config/prisma');

const createCategory  = async (req, res) => {
    console.log('Creating category with data:', req.body);
    try {
        const data = req.body;

        const category = await prisma.category.create({
            data
        });
        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// get categories
const getCategories  = async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// get category by id
const getCategoryById  = async (req, res) => {
    const { id } = req.params;
    try {
        const category = await prisma.category.findUnique({
            where: { id: parseInt(id) },
            include: {
                products: true
            }
        });
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        res.json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// update category
const updateCategory  = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedCategory = await prisma.category.update({
            where: {
                id: Number(id)
            },
            data: req.body,
            include: {
                products: true
            }
        });

        return res.status(200).json({
            success: true,  
            data: updatedCategory
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
// delete category
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const categoryId = parseInt(id);

    // Validate ID
    if (isNaN(categoryId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category id'
      });
    }

    // Check if category exists
    const existingCategory = await prisma.category.findUnique({
      where: {
        id: categoryId
      }
    });

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check whether products are linked to this category
    const productCount = await prisma.product.count({
      where: {
        categorySlug: existingCategory.slug
      }
    });

    if (productCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category. ${productCount} product(s) are linked to this category.`
      });
    }

    // Delete category
    await prisma.category.delete({
      where: {
        id: categoryId
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting category:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal Server Error'
    });
  }
};

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
}