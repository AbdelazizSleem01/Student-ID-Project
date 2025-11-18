import mongoose, { Schema, Document } from 'mongoose';
import { IUser } from '@/types/IUser';

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  profileImage: { type: String },
  status: { type: String, enum: ['active', 'inactive', 'pending'], default: 'active' },
  faculty: { type: String },
  major: { type: String },
  university: { type: String },
  universityId: { type: String },
  academicYear: { type: String },
  enrollmentDate: { type: String },
  validUntil: { type: String },
  linkedin: { type: String },
  github: { type: String },
  cvUrl: { type: String },
  documents: {
    nationalId: { type: String },
    universityCard: { type: String },
    certificates: [{ type: String }],
    schedule: { type: String },
  },
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      const retAny = ret as any;
      retAny.id = retAny._id?.toString();
      delete retAny._id;
      delete retAny.__v;
      return retAny;
    }
  }
});

UserSchema.virtual('id').get(function() {
  return (this._id as any).toString();
});

UserSchema.set('toJSON', { virtuals: true });

export default mongoose.models.User || mongoose.model<IUser & Document>('User', UserSchema);
