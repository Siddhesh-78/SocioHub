// import mongoose from "mongoose";

// const eventschema = new mongoose.Schema({
//   date: { type: String, required: true },
//   time: { type: String, required: true },
//   event: { type: String, required: true },
// });

// export default mongoose.models.Event || mongoose.model("Event", eventschema);

import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  date: { type: String, required: true },
  time: { type: String, required: true },
  event: { type: String, required: true },
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model("Event", eventSchema);

