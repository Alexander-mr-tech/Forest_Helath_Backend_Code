import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Feedback = sequelize.define('Feedback', {
  feedback_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'id_feedback',
  },
  comment: {
    type: DataTypes.STRING(5000),
    allowNull: true,
    field: 'comment',
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: true,
    field: 'email',
  },
  android_id: {
    type: DataTypes.STRING(100),
    allowNull: true,
    field: 'android_id',
  },
}, {
  tableName: 'feedback',
  timestamps: false,
});

export default Feedback;
