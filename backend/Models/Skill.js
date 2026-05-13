const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: String,
  icon: String, 
});

module.exports = mongoose.model('Skill', SkillSchema);