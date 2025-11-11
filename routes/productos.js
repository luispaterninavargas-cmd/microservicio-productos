import express from 'express';
const router = express.Router();
import productController from '../controllers/productController.js';

router.post('/', productController.crearProducto);
router.get('/', productController.getAll); 
router.get('/:id', productController.getOne);
router.put('/:id', productController.actualizarProducto);
router.delete('/:id', productController.eliminarProducto);

export default router;  