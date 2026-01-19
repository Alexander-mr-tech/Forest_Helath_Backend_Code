import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();  // Load environment variables from .env file

// Create a Sequelize instance for PostgreSQL
const sequelize = new Sequelize(
  process.env.PGDATABASE,  // database name
  process.env.PGUSER,      // user
  process.env.PGPASSWORD,  // password
  {
    host: process.env.PGHOST,
    port: process.env.PGPORT,
    dialect: 'postgres',
    logging: false, // optional
  }
);

// Test the connection
sequelize.authenticate()
  .then(() => {
    console.log('Database connected successfully');
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
  });

export default sequelize;
