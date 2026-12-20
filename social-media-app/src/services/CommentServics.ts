import axios from "axios";
import type { Responces } from "../types/response";
import type { IComment } from "../interfaces/Icomeent";
import type { ILikeUnlike } from "../interfaces/ILikeUnlike";



 const token =  localStorage.getItem('token')

class CommentSevices{


    async  createComment(formData : FormData , postId: string): Promise<Responces<{comment : IComment}>> {
        const {data} = await axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`, formData, {
            headers : {
                token : token
            }
        })
    
    
        return data ;
    }
    async  deleteComment( commentId: string , postId: string) : Promise<Responces<{}>>{
        const {data} = await axios.delete(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}` , {
            headers:{
                token:token
            }
            
        })
       
     
        return data;
    }

    async  updateComment(formData: FormData ,commentId: string , postId: string ): Promise<Responces<{comment : IComment}>>  {
        
        const {data} = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`, formData ,{
            headers:{
                token:token
            }
            
        })
            
         return data;
    
    }

    async likeUnlikeComment(commentId: string , postId: string) : Promise<Responces<{likeUnlike : ILikeUnlike}>>{
    const {data} = await axios.put(`https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/like`, {}, {
            headers:{
                token : token
            }
        })
  
   return data;
    }

    async getPostComments(postId : string ) : Promise<Responces<{Comments : IComment[]}>>{
        const {data} = await axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10` ,{
            headers:{
                token : token ,
            }

        })
        return data;
    }

}

const commentSevices = new CommentSevices();

export default commentSevices;