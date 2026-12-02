require('dotenv').config();

const development = {
  username: process.env.DB_USER.trim(),
  password: process.env.DB_PASSWORD.trim(),
  database: process.env.DB_DATABASE.trim(),
  host: process.env.DB_HOST.trim(),
  port: Number(process.env.DB_PORT.trim()),
  dialect: process.env.DB_DIALECT.trim()
};

module.exports = {
  development,
  test: {
    ...development,
    database: `${development.database}_test`
  },
  production: {
    ...development,
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  }
};
