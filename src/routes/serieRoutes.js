const { Router } = require('express')
const serieController = require('../controllers/serieController')
const episodioController = require('../controllers/episodioController')
const actorController = require('../controllers/actorController')
const { validarIdParams, validarCreateSerie } = require('../middlewares/validateSerie')
const router = Router()

router.get('/', serieController.obtenerSeries)
router.get('/:id', validarIdParams, serieController.obtenerSerie)
router.post('/', validarCreateSerie, serieController.crearSerie)
router.put('/:id', validarIdParams, serieController.actualizarSerie)
router.delete('/:id', validarIdParams, serieController.eliminarSerie)

router.get('/:serieId/episodios', episodioController.obtenerEpisodiosEnSerie)
router.post('/:serieId/episodios', episodioController.crearEpisodio)

router.get('/:serieId/actores', actorController.obtenerActoresDeSerie)
router.post('/:serieId/actores', actorController.agregarActoresASerie)
router.delete('/:serieId/actores/:actorId', actorController.quitarActorDeSerie)

module.exports = router