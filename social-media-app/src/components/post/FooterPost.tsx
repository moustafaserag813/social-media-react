import { useContext, useState } from "react";
import type { IPost } from "../../interfaces/Ipost";
import { AuthContext } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
// import type { Responces } from "../../types/response";
// import type { IComment } from "../../interfaces/Icomeent";
// import type { IComment } from "../../interfaces/Icomeent";
// import type { Responces } from "../../types/response";

export default function FooterPost({
  post,
  setOpenedPostId,
  openedPostId,
  getPostComments,
  likeUnlikePost,
  setComments,
}: {
  post: IPost | undefined;
  setOpenedPostId: any;
  openedPostId: any;
  likeUnlikePost: any;
  getPostComments: (postId: string) => Promise<void>;
  setComments: any;
}) {
  const { userData } = useContext(AuthContext);
  const [isLike, setIsLike] = useState(post?.likes?.includes(userData._id));
  const [newLikesCount, setNewLikesCount] = useState(post?.likesCount || 0);
  const navigate = useNavigate();
  async function handelLikesCount() {
    if (isLike) {
      setIsLike(false);
      setNewLikesCount((prev: number) => prev - 1);
    }
    //like
    else {
      setNewLikesCount((prev: number) => prev + 1);
      setIsLike(true);
    }
    try {
      await likeUnlikePost(post?._id);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="px-4 pb-2 pt-3 text-sm text-slate-500">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={12}
                height={12}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-thumbs-up"
                aria-hidden="true"
              >
                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                <path d="M7 10v12" />
              </svg>
            </span>
            <button
              type="button"
              className="font-semibold transition cursor-default"
            >
              {newLikesCount}
              <span className="ms-1">likes</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
            <span className="inline-flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={13}
                height={13}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-repeat2 lucide-repeat-2"
                aria-hidden="true"
              >
                <path d="m2 9 3-3 3 3" />
                <path d="M13 18H7a2 2 0 0 1-2-2V6" />
                <path d="m22 15-3 3-3-3" />
                <path d="M11 6h6a2 2 0 0 1 2 2v10" />
              </svg>
              {post?.sharesCount}
            </span>
            <span>{post?.commentsCount}</span>
            <button
              onClick={() => navigate("/posts/" + post?._id)}
              className="rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
            >
              View details
            </button>
          </div>
        </div>
      </div>
      <div className="mx-4 border-t border-slate-200" />
      <div className="grid grid-cols-3 gap-1 p-1">
        <button
          className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm ${
            isLike
              ? "bg-[#e7f3ff] text-[#1877f2]"
              : "text-slate-600 hover:bg-slate-100"
          }`}
          onClick={handelLikesCount}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-thumbs-up"
            aria-hidden="true"
          >
            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
            <path d="M7 10v12" />
          </svg>

          <span>Like</span>
        </button>

        <button
          className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
          onClick={() => {
            if (openedPostId !== post?.id) {
              setOpenedPostId(post?.id);
              if (post?._id) {
                getPostComments(post._id);
              }
              setComments(post?._id);
            } else {
              setOpenedPostId(null);
            }
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-message-circle"
            aria-hidden="true"
          >
            <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
          </svg>
          <span>Comment</span>
        </button>
        <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-share2 lucide-share-2"
            aria-hidden="true"
          >
            <circle cx={18} cy={5} r={3} />
            <circle cx={6} cy={12} r={3} />
            <circle cx={18} cy={19} r={3} />
            <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
            <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
          </svg>
          <span>Share</span>
        </button>
      </div>
    </>
  );
}
