import axios from "axios";
import type { getPostsResponse } from "../types/response";

const token = localStorage.getItem("token");
class PsotServices {
  async getAllPoats() : Promise< getPostsResponse>{
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/posts",
      {
        headers: {
          token: token,
        },
      },
    );
    return data;
  }

  async createPost(formData: FormData) {
    const { data } = await axios.post(
      "https://route-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: token,
        },
      },
    );

    return data;
  }

  async deletePost(postId: string) {
    const { data } = await axios.delete(
      "https://route-posts.routemisr.com/posts/" + postId,
      {
        headers: {
          token: token,
        },
      },
    );
    return data;
  }

  async updatePost(formData: FormData, postId: string) {
    const { data } = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}`,
      formData,
      {
        headers: {
          token: token,
        },
      },
    );

    return data;
  }

  async likeUnlikePost(postId: string) {
    const { data } = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}/like`,{},
      {
        headers: {
          token: token,
        },
      },
    );
    return data;
  }


async getPostDetails(postId: string){
   const {data} = await axios.get(`https://route-posts.routemisr.com/posts/${postId}` , {
    headers:{
      token : token ,
    }
    
   })

   return data ;
}






}

const postServices = new PsotServices();
export default postServices;
