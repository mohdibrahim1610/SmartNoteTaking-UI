export interface UserProfile {
  userId: number;
  displayName: string;
  firstName: string;
  lastName: string;
  email: string;
  adObjId?: string;
  profileImageUrl?: string;
  createdOn: string | Date;
}
