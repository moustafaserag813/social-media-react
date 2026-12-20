

import { useEffect, useState } from "react";
import type { IPost } from "../interfaces/Ipost";
import HeaderPost from "../components/post/HeaderPost";

import BodyPost from "../components/post/BodyPost";
import FooterPost from "../components/post/FooterPost";

import postServices from "./../services/postsServices";
import CreateComment from "../components/CreateComment";
import commentSevices from "../services/CommentServics";
import type { IComment } from "../interfaces/Icomeent";
import { useParams } from "react-router-dom";











export default function PostDetails() {


const {postId = ''} = useParams()
// console.log(postId)



  const [post, setPost] = useState<IPost>();
  const [content, setContent] = useState("");
  const [imgFile, setimgFile] = useState("");
 const [editMode, setEditMode] = useState(false);
  const [openedPostId, setOpenedPostId] = useState<string | null>(null);
  const [comments, setComments] = useState<IComment[]>([]);



async function  getPostDetails() {
  const response = await postServices.getPostDetails(postId)
  console.log(response.data.post)
 setPost(response.data.post)
     getPostComments();
 console.log(comments)
} 
 useEffect(()=>{
  getPostDetails();
 } , []);



  async function deletePost(postId: string) {
    await postServices.deletePost(postId);
    getPostDetails();
  }

  async function createcomment(formData: FormData, postId: string) {
    const response = await commentSevices.createComment(formData, postId);

    return response;
  }

  async function deleteComment(commentId: string, postId: string) {
    const reponse = await commentSevices.deleteComment(commentId, postId);
    getPostComments();

    return reponse;
  }


  async function updateComment(
    formData: FormData,
    commentId: string,
    postId: string,
  ) {
    await commentSevices.updateComment(formData, commentId, postId);
  }

  async function updatePost( formData: FormData,   postId: string) {

    const response = await postServices.updatePost(formData , postId)
  return response;
  }

  async function likeUnlikePost(postId: string) {
    const response =await postServices.likeUnlikePost(postId);
    return response;
   
  }
  async function likeUnlikeComment(commentId: string ,postId: string ) {
    const response =await commentSevices.likeUnlikeComment(commentId ,postId);
    console.log(response)
    return response;
   
  }

  async function getPostComments() {
     const response = await commentSevices.getPostComments(postId)
  setComments(response.data.comments || []);
    console.log(response.data.comments)
    console.log(response.message, response.ssuccess ,comments )
  }
  return (
      <div className=" mx-auto max-w-3xl p-4">
      
           <div key={postId} className="my-4">
             <article className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
               {/* //post header// */}
               <HeaderPost post={post}  deletePost={deletePost} setEditMode={setEditMode} editMode={editMode} />
   
               {/* post body  */}
               <BodyPost  post={post}   editMode={editMode} updatePost={updatePost} setEditMode={setEditMode}></BodyPost>
   
               {/*  //post footer// */}
               <FooterPost
                 post={post}
                comments={comments} 
                   setComments={setComments}
                 setOpenedPostId={() =>
                   setOpenedPostId(openedPostId === postId? null : postId )
                 }
                 openedPostId={openedPostId === postId }
                 likeUnlikePost={likeUnlikePost}
               ></FooterPost>
   
               {openedPostId !== postId  ? (
                 post?.body && (
                   <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                     <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                       Top Comment
                     </p>
                     <div className="flex items-start gap-2">
                       <img
                         alt={post.topComment?.commentCreator?.name}
                         className="h-8 w-8 rounded-full object-cover"
                         src={post.topComment?.commentCreator?.photo}
                       />
                       <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
                         <p className="truncate text-xs font-bold text-slate-900">
                           {post.topComment?.commentCreator?.name}
                         </p>
                         {post.topComment?.content && (
                           <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">
                             {post.topComment?.content}
                           </p>
                         )}
                         {post.topComment?.image && (
                           <img
                             alt="Top comment"
                             className="mt-2 max-h-44 w-full rounded-lg object-cover"
                             src={post.topComment?.image}
                           />
                         )}
                       </div>
                     </div>
                     <button className="mt-2 text-xs font-bold text-[#1877f2] hover:underline" onClick={getPostComments}>
                       View all comments
                     </button>
                   </div>
                 )
               ) : (
                 <CreateComment
                 post={post} 
                   setContent={setContent}
                   setimgFile={setimgFile}
                   deleteComment={deleteComment}
                   content={content}
                   imgFile={imgFile}
                   createcomment={createcomment}
                   comments={comments}
                   setComments={setComments}
                   getPostComments={getPostComments}
                   updateComment={updateComment}
                  getPostDetails={getPostDetails}
                   likeUnlikeComment={likeUnlikeComment}
                 ></CreateComment>

               )}
             </article>
           </div>
         
       </div>
  );
}
