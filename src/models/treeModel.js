// models/treeModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js'; // Check your DB config path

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
    count: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'trees',
    timestamps: true, // sets created_at and updated_at automatically
    createdAt: 'created_at',
    updatedAt: false // disable updated_at if your DB doesn't have it
});

export default Tree;