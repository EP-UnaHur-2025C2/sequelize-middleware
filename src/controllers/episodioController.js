const { Serie, Episodio } = require('../../db/models')

const obtenerEpisodiosEnSerie = async (req, res) => {
    try {
        const serieId = req.params.serieId
        const serie = await Serie.findByPk(serieId, {
            attributes: ['nombre','temporadas'],
            include: [
                {
                    model: Episodio,
                    attributes: ['titulo', 'duracion']
                }
            ]
        })
        res.status(200).json(serie)
    } catch (error) {
        res.status(500).json({message: "Error al crear el episodio"})
    }
}

const crearEpisodio = async (req, res) => {
    try {
        const serieId = req.params.serieId
        const serie = await Serie.findByPk(serieId)
        if (!serie) {
            return res.status(400).json({ message: "No se encontro la serie" })
        }
        const { titulo, duracion, fechaEmision } = req.body
        const episodio = await Episodio.create({
            titulo,
            duracion,
            fechaEmision,
            serieId
        })
        res.status(201).json(episodio)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

module.exports = {
    obtenerEpisodiosEnSerie,
    crearEpisodio
}