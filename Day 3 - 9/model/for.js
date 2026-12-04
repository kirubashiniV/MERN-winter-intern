const mongoose = require('mongoose');


const collegeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  rooms: {
    type: String,
    enum: ['Classroom', 'Lab', 'Library', 'Auditorium'], 
  }
});

const College = mongoose.model('College', collegeSchema);


module.exports = College;