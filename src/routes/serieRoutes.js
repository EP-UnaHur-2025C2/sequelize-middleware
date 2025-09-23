const { Router } = require('express')
const serieController = require('../controllers/serieController')
const episodioController = require('../controllers/episodioController')
const { validarIdParams, validarCreateSerie } = require('../middlewares/validateSerie')
const router = Router()

router.get('/', serieController.obtenerSeries)
router.get('/:id', validarIdParams, serieController.obtenerSerie)
router.post('/', validarCreateSerie, serieController.crearSerie)
router.put('/:id', validarIdParams, serieController.actualizarSerie)
router.delete('/:id', validarIdParams, serieController.eliminarSerie)

router.get('/:serieId/episodios', episodioController.obtenerEpisodiosEnSerie)
router.post('/:serieId/episodios', episodioController.crearEpisodio)

module.exports = router