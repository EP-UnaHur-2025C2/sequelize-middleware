const { Actor, Serie } = require('../../db/models')

const obtenerActores = async (req, res) => {
  const actores = await Actor.findAll()
  res.json(actores)
}

const obtenerActor = async (req, res) => {
  const actor = await Actor.findByPk(req.params.id)
  if (!actor) return res.status(404).json({ message: 'Actor no encontrado' })
  res.json(actor)
}

const crearActor = async (req, res) => {
    try {
        const { nombre, apellido } = req.body
        const actor = await Actor.create({
            nombre,
            apellido
        })
        res.status(201).json(actor)
    } catch (error) {
        res.status(500).json({ message: error.messages })
    }
}

const actualizarActor = async (req, res) => {
  const actor = await Actor.findByPk(req.params.id)
  if (!actor) return res.status(404).json({ message: 'Actor no encontrado' })
  await actor.update(req.body)
  res.json(actor)
}

const eliminarActor = async (req, res) => {
  const actor = await Actor.findByPk(req.params.id)
  if (!actor) return res.status(404).json({ message: 'Actor no encontrado' })
  await actor.destroy()
  res.json({ message: 'Actor eliminado correctamente' })
}

const obtenerActoresDeSerie = async (req, res) => {
    try {
        const serieId = req.params.serieId
        const serie = await Serie.findByPk(serieId, {
            attributes: ['nombre', 'temporadas'],
            include: [{
                model: Actor,
                attributes: ['nombre', 'apellido'],
                through: { attributes: [] }
            }]
        })
        if (!serie) return res.status(404).json({ message: 'Serie no encontrada' })
        res.status(200).json(serie)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const agregarActoresASerie = async (req, res) => {
    try {
        const { actorIds = [] } = req.body
        const serieId = req.params.serieId
        const serie = await Serie.findByPk(serieId)
        if (!serie) return res.status(404).json({ message: 'Serie no encontrada' })
        await serie.addActors(actorIds)
        res.status(201).json({ message: "Actores agregados a la serie correctamente" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const quitarActorDeSerie = async (req, res) => {
    try {
        const { serieId, actorId } = req.params
        const serie = await Serie.findByPk(serieId)
        if (!serie) return res.status(404).json({ message: 'Serie no encontrada' })
        await serie.removeActor(actorId)
        res.status(200).json({ message: 'Actor quitado de la serie con exito.' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    obtenerActores,
    obtenerActor,
    crearActor,
    actualizarActor,
    eliminarActor,
    obtenerActoresDeSerie,
    agregarActoresASerie,
    quitarActorDeSerie
}