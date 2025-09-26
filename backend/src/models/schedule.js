module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define('Schedule', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING },
    category: { type: DataTypes.STRING },
    type: { type: DataTypes.STRING },
    day: { type: DataTypes.STRING },
    startTime: { type: DataTypes.TIME },
    endTime: { type: DataTypes.TIME },
    location: { type: DataTypes.STRING },
    instructor: { type: DataTypes.STRING }
  });
  return Schedule;
};
