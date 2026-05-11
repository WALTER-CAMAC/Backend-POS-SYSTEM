const mongoose = require("mongoose");

const newSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  number: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});
newSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("ALUMNO", newSchema);
