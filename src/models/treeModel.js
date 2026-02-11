import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Tree = sequelize.define('Tree', {
  tree_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  plot_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  species: {
    type: DataTypes.STRING,
    allowNull: false
  },

  // ✅ Admin target (e.g. 100)
  assigned_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },

  // ✅ User actual (filled later)
  count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'trees',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,

  indexes: [
    {
      name: 'uq_trees_plot_species',
      unique: true,
      fields: ['plot_id', 'species']
    }
  ]
});

export default Tree;
