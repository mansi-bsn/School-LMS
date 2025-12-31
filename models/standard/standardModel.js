const mongoose = require("mongoose");

const standardSchema = new mongoose.Schema({
  stdName: {
    type: String,
    required: true,
    unique: true
  },
  section: {
    type: String,
    default: null
  }
}, { timestamps: true });

// // Auto update timestamp on save
// standardSchema.pre("save", async function(next){
//   this.last_updated = Date.now();
// });

module.exports = mongoose.model("Standard", standardSchema);
