import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Answer = sequelize.define('Answer', {
  text: {
    type: DataTypes.STRING,
    allowNull: false
  },
  isCorrect: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});
export default Answer;
