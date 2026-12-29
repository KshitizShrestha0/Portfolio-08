
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    githubId: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    githubUrl: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      default: "",
    },
    topics: {
      type: [String],
      default: [],
    },
    githubUpdatedAt: {
      type: Date,
      default: null,
    },
    isVisible: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
