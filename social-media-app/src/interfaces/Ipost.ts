import type { IComment } from "./Icomeent";
import type { IUser } from "./Iuser";

export interface IPost {
  _id: string;
  id: string;
  body: string;
  bookmarked: boolean;
  commentsCount: number;
  createdAt: string;
  isShare: boolean;
  likes: any[]; 
  likesCount: number;
  privacy: 'public' | 'private' | string;
  sharedPost: IPost | null;
  sharesCount: number;
  topComment: IComment | null; 
  comments : IComment;
  image :string, 
  user: IUser;
}