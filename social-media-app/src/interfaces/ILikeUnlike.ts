import type { IComment } from "./Icomeent";



export interface ILikeUnlike {
    liked: boolean;
    likesCount: number;
    comment: IComment;

}