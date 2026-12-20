// import { useState } from "react";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import type { IComment } from "../interfaces/Icomeent";
import type { IPost } from "../interfaces/Ipost";

// import commentSevices from "../services/CommentServics";
// import commentSevices from "../services/CommentServics";

export default function Comments({
  getPostComments,
  comments,
  deleteComment,
  post,
  updateComment,
  likeUnlikeComment,
  // setComments,
}: {
  getPostComments?: any;
  comments: IComment[] | undefined;
  likeUnlikeComment: any;
  deleteComment: any;
  updateComment: any;
 setComments: React.Dispatch<React.SetStateAction<IComment[]>>; 
  getAllPosts?: () => void;
  post: IPost | undefined;
}) {
  const { userData } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [layerOpen, setLayerOpen] = useState(false);
  const [selectedComment, setSelectedComment] = useState<any>(null);
  const [editMode, setEditMode] = useState<string | any>(null);
  const [newCaption, setNewCaption] = useState<any>(false);
  const [isLoading, setIsLoading] = useState<any>(null);
  const [isLike, setIsLike] = useState<string[]>([]);

  const [newLikesCount, setNewLikesCount] = useState<Record<string, number>>(
    {},
  );

  async function handelLikesCount(commentId: string, postId: string) {
    const wasLiked = isLike.includes(commentId);

    try {
      await likeUnlikeComment(commentId, postId);

      setIsLike((prev) =>
        wasLiked
          ? prev.filter((id) => id !== commentId)
          : prev.includes(commentId)
            ? prev
            : [...prev, commentId],
      );

      setNewLikesCount((prev) => {
        const currentCount =
          prev[commentId] ??
          comments!.find((c) => c._id === commentId)?.likesCount ??
          0;

        return {
          ...prev,
          [commentId]: Math.max(0, currentCount + (wasLiked ? -1 : 1)),
        };
      });
    } catch (error) {
      console.log(error);
    }
  }

  // useEffect(() => {
  //   const initialLikedComments = (comments ?? [])
  //     .filter(
  //       (comment) =>
  //         Boolean(comment._id) && comment.likes?.includes(userData._id),
  //     )
  //     .map((comment) => comment._id)
  //     .filter((id): id is string => Boolean(id));

  //   setIsLike(initialLikedComments) 
  // }, [comments, userData._id]);

  async function handelDeleteComment() {
    setIsLoading(true);

    try {
      await deleteComment(selectedComment._id, post?._id);
      await getPostComments?.();
    
    } finally {
      setIsLoading(false);
      setLayerOpen(false);
      setSelectedComment(null);
    }
  }
  async function handleUpdateComment() {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("content", newCaption);
    try {
      await updateComment(formData, selectedComment._id, post?._id);
      await getPostComments?.(post?._id);
      
    } finally {
      setEditMode(null);
      setIsLoading(false);
    }

  }
   

  return (
    <div className="min-w-0 flex-1" onClick={getPostComments}>
     {Array.isArray(comments) && comments.map((comment) => (
        <div className="relative flex items-start gap-2">
          <img
            alt={comment.commentCreator?.name}
            className="mt-0.5 h-8 w-8 rounded-full object-cover"
            src={comment.commentCreator?.photo}
          />
          <div className="min-w-0 flex-1">
            <div className="relative inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    {comment.commentCreator?.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {comment.commentCreator?.email} · {comment.createdAt}
                  </p>
                </div>
              </div>
              {selectedComment?._id == comment._id &&
              comment.commentCreator?._id === userData?._id &&
              editMode ? (
                <form
                  onSubmit={handleUpdateComment}
                  className="mt-2 flex items-center gap-2"
                >
                  <input
                    className="w-full rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                  />
                  {!isLoading ? (
                    <button
                      className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60"
                      onClick={() => {
                        setSelectedComment(comment);
                        handleUpdateComment();
                      }}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60"
                      disabled
                    >
                      Saving...
                    </button>
                  )}

                  <button
                    className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    onClick={() => setEditMode(editMode)}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                    {comment.content}
                  </p>
                  {comment.image && (
                    <img
                      alt="Comment"
                      className="mt-2 max-h-52 w-full rounded-lg object-cover"
                      src={comment.image}
                    />
                  )}
                </>
              )}
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-slate-400">
                  {comment.createdAt}
                </span>
                <button
                  className={`text-xs font-semibold hover:underline disabled:opacity-60 ${
                    comment._id && isLike.includes(comment._id)
                      ? "text-[#1877f2]"
                      : "text-slate-500"
                  }`}
                  onClick={() => {
                    if (!comment._id) return;

                    handelLikesCount(comment._id, post!._id);
                  }}
                >
                 <span className="me-1">Like</span>
                  {(comment._id  && isLike.includes(comment._id)? newLikesCount[comment._id] : undefined) ??
                    comment.likesCount ??
                    0}
                </button>
                <button className="text-xs font-semibold transition hover:underline disabled:opacity-60 text-slate-500 hover:text-[#1877f2]">
                  Reply
                </button>
              </div>

              {comment.commentCreator?._id === userData?._id && (
                <div className="relative" data-comment-menu-root="true">
                  <button
                    className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                    onClick={() => {
                      setSelectedComment(comment);
                      setIsOpen(!isOpen);
                    }}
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
                      className="lucide lucide-ellipsis"
                      aria-hidden="true"
                    >
                      <circle cx={12} cy={12} r={1} />
                      <circle cx={19} cy={12} r={1} />
                      <circle cx={5} cy={12} r={1} />
                    </svg>
                  </button>

                  {selectedComment?._id === comment._id && isOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(!isOpen)}
                      />
                      <div className="absolute right-0 z-20 mt-1 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
                        <button
                          className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          onClick={() => {
                            if (comment.commentCreator?._id !== userData?._id)
                              return;

                            setSelectedComment(comment);
                            setNewCaption(comment.content);
                            setEditMode(true);
                            setIsOpen(false);
                          }}
                        >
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
                            className="lucide lucide-pencil"
                            aria-hidden="true"
                          >
                            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                            <path d="m15 5 4 4" />
                          </svg>
                          Edit
                        </button>
                        <button
                          className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50"
                          onClick={() => {
                            setLayerOpen(!layerOpen);
                            setSelectedComment(comment);
                          }}
                        >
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
                            className="lucide lucide-trash2 lucide-trash-2"
                            aria-hidden="true"
                          >
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                            <path d="M3 6h18" />
                            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {layerOpen && (
              <div className="fixed inset-0 z-90 flex items-center justify-center bg-slate-900/60 p-4">
                <div className="w-full max-w-130 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                    <h4 className="text-base font-extrabold text-slate-900">
                      Confirm action
                    </h4>
                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                      onClick={() => setLayerOpen(!isOpen)}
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
                        className="lucide lucide-x"
                        aria-hidden="true"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-start gap-3 p-4">
                    <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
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
                        className="lucide lucide-triangle-alert"
                        aria-hidden="true"
                      >
                        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                        <path d="M12 9v4" />
                        <path d="M12 17h.01" />
                      </svg>
                    </div>
                    <div>
                      <h5 className="text-sm font-extrabold text-slate-900">
                        Delete this comment?
                      </h5>
                      <p className="mt-1 text-sm text-slate-600">
                        This comment will be permanently removed.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                      onClick={() => setLayerOpen(!isOpen)}
                    >
                      Cancel
                    </button>
                    {!isLoading ? (
                      <button
                        type="button"
                        className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-70"
                        onClick={handelDeleteComment}
                      >
                        Delete comment
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-70"
                        disabled
                      >
                        Deleting comment...
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
