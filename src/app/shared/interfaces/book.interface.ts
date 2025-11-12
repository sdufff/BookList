export interface IBook {
  id: string;
  title: string;
  author: string;
  year: number;
  coverImage: string;
  readStatus: ReadStatus;
  description?: string;
}

export enum ReadStatus {
  NotRead = 'NOT_READ',
  Reading = 'READING',
  Completed = 'COMPLETED'
}
