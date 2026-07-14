const mongoose = require("mongoose");

const issueRecordSchema = new mongoose.Schema({
  member: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Member"
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book"
  },
  issueDate: {
    type: Date,
    default: Date.now
  },
  returnDate: Date
}, {
  timestamps: true
});

module.exports = mongoose.model("IssueRecord", issueRecordSchema);