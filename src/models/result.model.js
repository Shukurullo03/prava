import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Result = sequelize.define('Result', {
  total: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  correct: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  percentage: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
}, {
  tableName: 'results',
  timestamps: true,
});

export default Result;
