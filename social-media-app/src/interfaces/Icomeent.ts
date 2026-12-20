import type { IUser } from "./Iuser";

export interface IComment {
  _id?: string;
  content?: string; 
  image?: string;  
  createdAt?: string;
  likesCount?: number;
  commentCreator?: IUser; 
likes : string;
liked: boolean;
}