import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import Answer from './answer.model.js';

const Question = sequelize.define('Question', {
  text: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

Question.hasMany(Answer, { foreignKey: 'questionId', onDelete: 'CASCADE' });
Answer.belongsTo(Question, { foreignKey: 'questionId' });

export default Question;
