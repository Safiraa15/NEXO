const { Sequelize, DataTypes } = require('sequelize');
const config = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  dialect: 'mysql',
  logging: false
};
const sequelize = new Sequelize(process.env.DB_NAME || 'schedio_db', process.env.DB_USER || 'root', process.env.DB_PASS || '', config);

const User = require('./user')(sequelize, DataTypes);
const Task = require('./task')(sequelize, DataTypes);
const Schedule = require('./schedule')(sequelize, DataTypes);
const Activity = require('./activity')(sequelize, DataTypes);

// relations
User.hasMany(Task, { onDelete: 'CASCADE' });
Task.belongsTo(User);

User.hasMany(Schedule, { onDelete: 'CASCADE' });
Schedule.belongsTo(User);

User.hasMany(Activity, { onDelete: 'CASCADE' });
Activity.belongsTo(User);

module.exports = { sequelize, User, Task, Schedule, Activity };
