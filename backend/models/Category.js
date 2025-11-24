const categorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  month: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Month",
    required: true
  },
  name: {
    type: String,
    required: true
  },
  budget: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Category", categorySchema);
