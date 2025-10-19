// import dotenv from 'dotenv'
// import mongoose from 'mongoose'


// export const connectionInstance = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_DB_URI)
//         console.log("connection eshtalished")
//     } catch (error) {
//         console.log(error)
//     }
// }


import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

// Configure pg to not reject unauthorized SSL
pg.defaults.ssl = {
  rejectUnauthorized: false
};

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectModule: pg,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  logging: console.log, // Enable logging to see what's happening
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

export const connectionInstance = async () => {
  try {
    console.log('🔌 Attempting to connect to PostgreSQL...');
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connection established successfully');
    
    await sequelize.sync({ alter: true });
    console.log('✅ Database models synchronized');
    
    return sequelize;
  } catch (error) {
    console.error('❌ Unable to connect to PostgreSQL:', error.message);
    console.error('Full error:', error);
    throw error;
  }
};

export default sequelize;