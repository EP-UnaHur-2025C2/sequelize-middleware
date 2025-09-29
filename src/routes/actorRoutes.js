const { Router } = require('express')
const actorController = require('../controllers/actorController')
const router = Router()

router.get('/', actorController.obtenerActores)
router.get('/:id', actorController.obtenerActor)
router.post('/', actorController.crearActor)
router.put('/:id', actorController.actualizarActor)
router.delete('/:id', actorController.eliminarActor)

module.exports = router