const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const config = require('../config/config.js').development;

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

const db = {};
const files = fs.readdirSync(__dirname)
  .filter((file) =>
    file.endsWith('.js') &&
    file !== 'index.js'
  );

for (const file of files) {
  const model = require(path.join(__dirname, file))(
    sequelize,
    Sequelize.DataTypes
  );

  db[model.name] = model;
}

Object.keys(db).forEach((modelName) => {
  if (typeof db[modelName].associate === 'function') {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
