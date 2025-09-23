'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Episodio extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Episodio.belongsTo(models.Serie, {
        foreignKey: 'serieId'
      })
    }
  }
  Episodio.init({
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    duracion: DataTypes.INTEGER,
    fechaEmision: DataTypes.DATE,
    serieId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Series',
        key: 'id'
      }
    }
  }, {
    sequelize,
    modelName: 'Episodio',
    tableName: 'Episodios',
  });
  return Episodio;
};