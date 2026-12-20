import type { IPost } from "../interfaces/Ipost";

export type Responces<IData> = {
  ssuccess: boolean;
  message: string;
  data: IData;
};
export type getPostsResponse = Responces<{ posts: IPost[] }> & {
  meata: {
    pagination: {
      currentPage: number;
      limit: number;
      nextPage: number;
      numberOfPages: number;
      total: number;
    };
  };
};
