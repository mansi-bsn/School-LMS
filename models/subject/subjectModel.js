const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  subName: { type: String, required: true },

  stdId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Standard",
    required: true
  },

  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",        // teacher user
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Subject", subjectSchema);


// Auto update timestamp on save
// subjectSchema.pre("save", async function(next){
//   this.last_updated = Date.now();
// });
