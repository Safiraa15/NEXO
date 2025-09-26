module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    course: { type: DataTypes.STRING },
    deadline: { type: DataTypes.DATE },
    priority: { type: DataTypes.STRING, defaultValue: 'medium' },
    status: { type: DataTypes.STRING, defaultValue: 'pending' },
    progress: { type: DataTypes.INTEGER, defaultValue: 0 }
  });
  return Task;
};
