'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Serie extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Serie.hasMany(models.Episodio, {
        foreignKey: 'serieId',
      })
      Serie.belongsToMany(models.Actor, {
        through: 'SerieActores',
        foreignKey: 'serieId',
        otherKey: 'actorId'
      })
    }
  }
  Serie.init({
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    temporadas: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    estado: {
      type: DataTypes.ENUM('En emisión', 'Finalizada', 'Cancelada'),
      allowNull: false,
      defaultValue: 'En emisión'
    }
  }, {
    sequelize,
    modelName: 'Serie',
    tableName: 'Series',
  });
  return Serie;
};