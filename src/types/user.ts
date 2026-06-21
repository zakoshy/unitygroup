export type UserRole = 'admin' | 'chairperson' | 'secretary' | 'coordinator' | 'treasurer' | 'member';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  imageUrl?: string;
  role: UserRole;
  createdAt: number;
}

export interface Contribution {
  uid: string;
  year: number;
  months: {
    [key: string]: number;
  };
  total: number;
  updatedAt: number;
}