const Joi = require('joi')

const ESTADOS = ['En emisión', 'Finalizada', 'Cancelada']

const idParamsSchema = Joi.object({
    id: Joi.number().integer().positive().required()
}).messages({
    "any.required": "El parametro :id es obligatorio",
    "number.base": "El parametro :id debe ser un número",
    "number.integer": "El parametro :id debe ser entero",
    "number.positive": "El parametro :id debe ser positivo"
})

const createSerieSchema = Joi.object({
    nombre: Joi.string().min(2).trim().required(),
    temporadas: Joi.number().integer().min(1).required(),
    estados: Joi.string().valid(...ESTADOS).default('En emisión')
})

const validarIdParams = (req, res, next) => {
    const { error } = idParamsSchema.validate(req.params)
    if(error){
        return res.status(400).json({ message: error.details[0].message })
    }
    next()
}

const validarCreateSerie = (req, res, next) => {
    const { error, value } = createSerieSchema.validate(req.body)
    if(error){
        return res.status(400).json({ message: error.details[0].message })
    }
    req.body = value
    next()
}

module.exports = {
    validarIdParams,
    validarCreateSerie
}