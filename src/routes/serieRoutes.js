const { Router } = require('express')
const serieController = require('../controllers/serieController')
const { validarIdParams, validarCreateSerie } = require('../middlewares/validateSerie')
const router = Router()

router.get('/', serieController.obtenerSeries)
router.get('/:id', validarIdParams, serieController.obtenerSerie)
router.post('/', validarCreateSerie, serieController.crearSerie)

/*
router.put('/:id', )
router.delete('/:id', )
*/

module.exports = router