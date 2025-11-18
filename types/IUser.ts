export interface IUser {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
  status?: 'active' | 'inactive' | 'pending';
  faculty?: string;
  major?: string;
  university?: string;
  universityId?: string;
  academicYear?: string;
  enrollmentDate?: string;
  validUntil?: string;
  linkedin?: string;
  github?: string;
  cvUrl?: string;
  documents?: {
    nationalId?: string;
    universityCard?: string;
    certificates?: string[];
    schedule?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface UserDocument extends IUser, Document {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}