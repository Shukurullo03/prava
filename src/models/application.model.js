import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import User from './user.model.js';

const Application = sequelize.define('Application', {
  fullName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  birthDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  passportNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  category: {
    type: DataTypes.ENUM('A', 'B', 'C', 'D'),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
  },
}, {
  tableName: 'applications',
  timestamps: true,
});

// Aloqa: Har bir ariza bitta foydalanuvchiga tegishli
Application.belongsTo(User, { 
  foreignKey: 'userId',
  as: 'user', // Aloqa uchun 'user' aliasi qo‘shildi
});
User.hasMany(Application, { 
  foreignKey: 'userId',
  as: 'applications', // Teskari aloqa uchun 'applications' aliasi
});

export default Application;