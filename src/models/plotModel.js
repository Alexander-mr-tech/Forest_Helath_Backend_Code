// models/Plot.js (ES Modules)
import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../config/db.js'; // Correct the import based on ES Module syntax

const Plot = sequelize.define('Plot', {
  plot_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  plot_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  boundary: {
    type: DataTypes.GEOMETRY('POLYGON', 4326),
    allowNull: true
  },
  user_assigned: {
    type: DataTypes.STRING,
    allowNull: true
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  tableName: 'plots',
  timestamps: false, // set to true if you want Sequelize to manage createdAt/updatedAt automatically
});

export default Plot; // ES Module export
