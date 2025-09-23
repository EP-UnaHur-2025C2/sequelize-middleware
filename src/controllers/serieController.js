const { Serie } = require('../../db/models')

const obtenerSeries = async (req, res) => {
    try {
        const series = await Serie.findAll()
        res.status(200).json(series)
    } catch (error) {
        res.status(500).json({message: "Error al obtener las series"})
    }
}

const obtenerSerie = async (req, res) => {
    try {
        const id = req.params.id
        const serie = await Serie.findByPk(id)
        if(!serie){
            res.status(400).json({message: "Serie no encontrada"})
        }
        res.status(200).json(serie)
    } catch (error) {
        res.status(500).json({message: "Error al obtener la serie"})
    }
}

const crearSerie = async (req, res) => {
    try {
        const { nombre, temporadas, estado } = req.body
        const serie = await Serie.create({
            nombre,
            temporadas,
            estado
        })
        res.status(201).json(serie)
    } catch (error) {
        res.status(500).json({message: "Error al crear la serie"})
    }
}

const actualizarSerie = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, temporadas, estado } = req.body;
        const serie = await Serie.findByPk(id);
        if (!serie) return res.status(404).json({ error: 'Serie no encontrada' });
        await serie.update({ nombre, temporadas, estado });
        res.json(serie);
    } catch (error) {
        res.status(500).json({message: "Error al sctualizar la serie"})
    }
    
  }

const eliminarSerie =  async (req, res) => {
    try {
        const { id } = req.params;
        const serie = await Serie.findByPk(id);
        if (!serie) return res.status(404).json({ error: 'Serie no encontrada' });
        await serie.destroy();
        res.status(204).send();
    } catch (error) {
         res.status(500).json({message: "Error al eliminar la serie"})
    }
  }

module.exports = {
    obtenerSeries,
    obtenerSerie,
    crearSerie,
    actualizarSerie,
    eliminarSerie
}