// src/models/nodeRecordModel.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const NodeRecord = sequelize.define(
  'NodeRecord',
  {
    idnode_complete_records: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'idnode_complete_records',
    },

    // All columns as VARCHAR(45) in Django → STRING(45) here
    Location:               { type: DataTypes.STRING(45), allowNull: true, field: 'Location' },
    Node_Number:            { type: DataTypes.STRING(45), allowNull: true, field: 'Node_Number' },
    Sensor_Address:         { type: DataTypes.STRING(45), allowNull: true, field: 'Sensor_Address' },
    SapFlow:                { type: DataTypes.STRING(45), allowNull: true, field: 'SapFlow' },

    Vh_Outer:               { type: DataTypes.STRING(45), allowNull: true, field: 'Vh_Outer' },
    Vh_Inner:               { type: DataTypes.STRING(45), allowNull: true, field: 'Vh_Inner' },
    Alpha_Outer:            { type: DataTypes.STRING(45), allowNull: true, field: 'Alpha_Outer' },
    Alpha_Inner:            { type: DataTypes.STRING(45), allowNull: true, field: 'Alpha_Inner' },
    Beta_Outer:             { type: DataTypes.STRING(45), allowNull: true, field: 'Beta_Outer' },
    Beta_Inner:             { type: DataTypes.STRING(45), allowNull: true, field: 'Beta_Inner' },
    Tmax_Outer:             { type: DataTypes.STRING(45), allowNull: true, field: 'Tmax_Outer' },
    Tmax_Inner:             { type: DataTypes.STRING(45), allowNull: true, field: 'Tmax_Inner' },

    Pre_Temp_Down_Outer:    { type: DataTypes.STRING(45), allowNull: true, field: 'Pre_Temp_Down_Outer' },
    Max_Temp_Down_Outer:    { type: DataTypes.STRING(45), allowNull: true, field: 'Max_Temp_Down_Outer' },
    Post_Temp_Down_Outer:   { type: DataTypes.STRING(45), allowNull: true, field: 'Post_Temp_Down_Outer' },

    Pre_Temp_Upper_Outer:   { type: DataTypes.STRING(45), allowNull: true, field: 'Pre_Temp_Upper_Outer' },
    Max_Temp_Upper_Outer:   { type: DataTypes.STRING(45), allowNull: true, field: 'Max_Temp_Upper_Outer' },
    Post_Temp_Upper_Outer:  { type: DataTypes.STRING(45), allowNull: true, field: 'Post_Temp_Upper_Outer' },

    Pre_Temp_Down_Inner:    { type: DataTypes.STRING(45), allowNull: true, field: 'Pre_Temp_Down_Inner' },
    Max_Temp_Down_Inner:    { type: DataTypes.STRING(45), allowNull: true, field: 'Max_Temp_Down_Inner' },
    Post_Temp_Down_Inner:   { type: DataTypes.STRING(45), allowNull: true, field: 'Post_Temp_Down_Inner' },

    Pre_Temp_Upper_Inner:   { type: DataTypes.STRING(45), allowNull: true, field: 'Pre_Temp_Upper_Inner' },
    Max_Temp_Upper_Inner:   { type: DataTypes.STRING(45), allowNull: true, field: 'Max_Temp_Upper_Inner' },
    Post_Temp_Upper_Inner:  { type: DataTypes.STRING(45), allowNull: true, field: 'Post_Temp_Upper_Inner' },

    SWC_Outer:              { type: DataTypes.STRING(45), allowNull: true, field: 'SWC_Outer' },
    SWC_Inner:              { type: DataTypes.STRING(45), allowNull: true, field: 'SWC_Inner' },
    Heat_Capacity_Outer:    { type: DataTypes.STRING(45), allowNull: true, field: 'Heat_Capacity_Outer' },
    Heat_Capacity_Inner:    { type: DataTypes.STRING(45), allowNull: true, field: 'Heat_Capacity_Inner' },
    Pulse_Energy:           { type: DataTypes.STRING(45), allowNull: true, field: 'Pulse_Energy' },
    Pulse_Duration:         { type: DataTypes.STRING(45), allowNull: true, field: 'Pulse_Duration' },

    dendrometer_val:        { type: DataTypes.STRING(45), allowNull: true, field: 'dendrometer_val' },
    Time:                   { type: DataTypes.STRING(45), allowNull: true, field: 'Time' },
  },
  {
    tableName: 'node_complete_records',
    timestamps: false,
    freezeTableName: true,
  }
);

export default NodeRecord;
