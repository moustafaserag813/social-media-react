import { useContext, useState } from "react";
import type { IPost } from "../interfaces/Ipost";
import { AuthContext } from "../contexts/AuthContext";

import Comments from "./Comments";
import type { IComment } from "../interfaces/Icomeent";
// import commentSevices from "../services/CommentServics";
// import type { IUser } from "../interfaces/Iuser";

export default function CreateComment({
  setContent,
  setimgFile,
  content,
  imgFile,
  post,
  getAllPosts,
  createcomment,
  getPostComments,
  comments,
 deleteComment,
 updateComment,
likeUnlikeComment,
getPostDetails,
// setComments
}: {
  setContent: any;
  setimgFile: any;
  content: any;
  imgFile: any;
  post: IPost | undefined;
  getAllPosts: any;
  deleteComment: any;
  getPostComments: any;
  createcomment: any;
updateComment: any;
  comments : IComment[] | undefined;
  likeUnlikeComment: any;
  getPostDetails: any;
//  setComments: React.Dispatch<React.SetStateAction<IComment[]>>; 

}) {
  const { userData } = useContext(AuthContext);
  const [imgPreview, setImgPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  // const [isOpen, setIsOpen] = useState(false);

  async function HandelCreateComment(e: any) {
    e.preventDefault();
    setimgFile(imgFile);
    setIsLoading(true);
    const formData = new FormData();

    if (content) {
      formData.set("content", content);
    }
    if (imgFile) {
      formData.set("image", imgFile);
    }

 await createcomment(formData, post?._id);
    
    setContent("");
    setimgFile();
    getAllPosts?.();
    getPostDetails?.()
    
    getPostComments(post?._id);
   
    setIsLoading(false);
  }

  function handelImageCgange(e: any) {
    const imgFile = e.target.files[0];
    setimgFile(imgFile);
    const reader = new FileReader();
    reader.onload = function () {
      setImgPreview(reader.result as any);
    };
    reader.readAsDataURL(imgFile);
  }
  function removeImg() {
    setimgFile(null);
    setImgPreview(null);
  }

    
  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <p className="text-sm font-extrabold  tracking-wide text-slate-700">
            Comments
          </p>
          <span className="rounded-full bg-[#e7f3ff] px-2 py-0.5 text-[11px] font-bold text-[#1877f2]">
            {post?.commentsCount}
          </span>
        </div>
        <select className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:bg-white focus:ring-2">
          <option value="relevant">Most relevant</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <Comments updateComment={updateComment} getPostComments={getPostComments} comments={comments} deleteComment={deleteComment} post={post} likeUnlikeComment={likeUnlikeComment}></Comments>

      {content.trim().length === 1 && (
        <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          Comment must be at least 2 characters.
        </div>
      )}

      <div className="mt-3">
        <div className="flex items-start gap-2">
          <img
            alt={userData?.name}
            className="h-9 w-9 rounded-full object-cover"
            src={userData?.photo}
          />
          <form onSubmit={HandelCreateComment}
            className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white"
            data-comment-mention-root="true"
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`Comment as ${userData?.name}...`}
              rows={1}
              className="max-h-35 min-h-10 w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500"
            />
            <div className="mt-1 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <label className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-image"
                    aria-hidden="true"
                  >
                    <rect width={18} height={18} x={3} y={3} rx={2} ry={2} />
                    <circle cx={9} cy={9} r={2} />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <input
                    accept="image/*"
                    className="hidden"
                    type="file"
                    onChange={handelImageCgange}
                  />
                </label>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-smile"
                    aria-hidden="true"
                  >
                    <circle cx={12} cy={12} r={10} />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1={9} x2="9.01" y1={9} y2={9} />
                    <line x1={15} x2="15.01" y1={9} y2={9} />
                  </svg>
                </button>
              </div>
              {!isLoading ? (
                <button
                  disabled={content?.trim().length <= 1 && !imgFile}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100"
                  onClick={HandelCreateComment}
                  type="submit"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-send-horizontal"
                    aria-hidden="true"
                  >
                    <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
                    <path d="M6 12h16" />
                  </svg>
                </button>
              ) : (
                <button
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100"
                  disabled
                >
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                </button>
              )}
            </div>
          </form>
        </div>

        {imgPreview && (
          <div className="relative mt-2">
            <img
              alt="Comment preview"
              className="max-h-52 w-full rounded-lg object-cover"
              src={imgPreview}
            />
            <button
              type="button"
              className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white"
              onClick={removeImg}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
