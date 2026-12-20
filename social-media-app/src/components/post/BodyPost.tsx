import { useContext, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import type { IPost } from "../../interfaces/Ipost";

export default function BodyPost({
  post,
  setEditMode,
  editMode,
  updatePost,
  getAllPosts,
}: {
  post: IPost | undefined;
  editMode: any;
  updatePost: any;
  setEditMode: any;
  getAllPosts?: any;
}) {
  const [newCaption, setNewCaption] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { userData } = useContext(AuthContext);

  async function handleUpdatePost() {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("body", newCaption);
    try {
      await updatePost(formData, post?._id);

      await getAllPosts();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);

      setEditMode(false);
    }
  }
  return (
    <>
      {editMode && post?.user._id === userData._id ? (
        <div className="mt-3 p-4">
          <textarea
            value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)}
            maxLength={5000}
            className="min-h-27.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:ring-2"
          />
          <div className="mt-2 flex items-center justify-end gap-2">
            <button className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100">
              Cancel
            </button>
            {!isLoading ? (
              <button
                className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60"
                onClick={handleUpdatePost}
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
          </div>
        </div>
      ) : (
        <>
          {post?.body && (
            <div className="mt-3 p-4 pt-0">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                {post?.body}
              </p>
            </div>
          )}
        </>
      )}
      {post?.image && (
            <div className="max-h-155 overflow-hidden border-y border-slate-200 ">
              <button
                type="button"
                className="group relative block w-full cursor-zoom-in"
              >
                <img
                  alt="post"
                  className="w-full object-cover"
                  src={post?.image}
                />
                <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
              </button>
            </div>
          )}
    </>
  );
}
