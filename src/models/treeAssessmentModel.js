import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const TreeAssessment = sequelize.define("TreeAssessment", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  plot_id: { type: DataTypes.INTEGER, allowNull: false },

  species: { type: DataTypes.STRING, allowNull: false },

  lat: { type: DataTypes.DOUBLE, allowNull: false },
  lng: { type: DataTypes.DOUBLE, allowNull: false },

  close_image_path: { type: DataTypes.STRING, allowNull: false },
  far_image_path: { type: DataTypes.STRING, allowNull: false },

  result_json: { type: DataTypes.JSONB, allowNull: true },

  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: "tree_assessments",
  timestamps: false
});

export default TreeAssessment;
