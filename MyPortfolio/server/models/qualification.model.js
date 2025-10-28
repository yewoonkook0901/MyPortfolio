import mongoose from 'mongoose';

const QualificationSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true },
    description: { type: String, required: true },
    completion:  { type: Date,   required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Qualification', QualificationSchema);
