const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  first_name: {
    type: String,
    required: true
  },

  last_name: {
    type: String
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  contact: {
    type: String
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["admin", "student", "teacher"],
    required: true
  },

  std: {
    type: String
  },

  enrolled_courses: [{
    type: String
  }],

  language_preferences: {
    type: String,
    default: "English"
  },

  notification_enabled: {
    type: Boolean,
    default: true
  },

  attendance_record: [{
    date: Date,
    status: {
      type: String,
      enum: ["present", "absent", "leave"]
    }
  }],

  profile_pic: {
    type: String
  },

  last_login: {
    type: Date
  },

  updated_by: {
    type: String
  },

  created_at: {
    type: Date,
    default: Date.now
  },

  last_updated: {
    type: Date,
    default: Date.now
  },

  token: {
    type: String
  },

  assignedSubjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject"
  }],

  assignedTeacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  standardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Standard"
  },
  attendance: [
    {
      date: { type: Date, required: true },
      status: { type: String, enum: ['present', 'absent', 'leave'], required: true },
      markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      remark: String
    }
  ]  
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
