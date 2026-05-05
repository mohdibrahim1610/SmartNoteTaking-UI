export interface Note {
  id: number;
  title: string;
  content?: string;
  categoryId: number;
  userId: number;
  createdOn: string | Date;
  updatedOn?: string | Date;
}
