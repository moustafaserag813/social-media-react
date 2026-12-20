import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import postServices from "../services/postsServices";

export default function CreatePost({getAlllPosts} :{ getAlllPosts : any}) {
  const { userData } = useContext(AuthContext);
  const [caption, setCaption] = useState("");
  const [imgFile, setImgFile] = useState<string |null>("");
  const [imgPreview, setImgPreview] = useState<string | null>("");
  const [isLoading, setIsLoading] = useState(false);

  function handelImageCgange(e: any) {
    const imgFile = e.target.files[0];
    setImgFile(imgFile);
    const reader = new FileReader();
    reader.onload = function () {
      setImgPreview(reader.result as string);
    };
    reader.readAsDataURL(imgFile);
  }

  function removeImg() {
    setImgFile(null);
    setImgPreview(null);
  }

  async function createPost(e: any) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData();

    if (caption) {
      formData.set("body", caption);
    }
    if (imgFile) {
      formData.set("image", imgFile);
    }

    const response = await postServices.createPost(formData);
    removeImg();
    setCaption("");
    setIsLoading(false);
    getAlllPosts()
    console.log(response);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start gap-3">
        <img
          alt={userData?.name}
          className="h-11 w-11 rounded-full object-cover"
          src={userData?.photo}
        />
        <div className="flex-1">
          <p className="text-base font-extrabold text-slate-900">
            {userData?.name}
          </p>
          <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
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
              className="lucide lucide-earth"
              aria-hidden="true"
            >
              <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
              <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
              <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
              <circle cx={12} cy={12} r={10} />
            </svg>
            <select className="bg-transparent outline-none">
              <option value="public">Public</option>
              <option value="following">Followers</option>
              <option value="only_me">Only me</option>
            </select>
          </div>
        </div>
      </div>
      <div className="relative">
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          rows={4}
          placeholder="What's on your mind, ali?"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[17px] leading-relaxed text-slate-800 outline-none transition focus:border-[#1877f2] focus:bg-white"
         
        />
      </div>
      {imgPreview && (
        <div className="relative mt-2">
          <img
            alt="Preview"
            className="max-h-60 w-full rounded-lg object-cover"
            src={imgPreview}
          />

          <button
            className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white backdrop-blur-sm"
            onClick={removeImg}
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
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <div className="relative flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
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
              className="lucide lucide-image text-emerald-600"
              aria-hidden="true"
            >
              <rect width={18} height={18} x={3} y={3} rx={2} ry={2} />
              <circle cx={9} cy={9} r={2} />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            <span className="hidden sm:inline">Photo/video</span>
            <input
              onChange={handelImageCgange}
              accept="image/*"
              className="hidden"
              type="file"
            />
          </label>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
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
              className="lucide lucide-smile text-amber-500"
              aria-hidden="true"
            >
              <circle cx={12} cy={12} r={10} />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1={9} x2="9.01" y1={9} y2={9} />
              <line x1={15} x2="15.01" y1={9} y2={9} />
            </svg>
            <span className="hidden sm:inline">Feeling/activity</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
       { !isLoading?  
        (<button
        disabled={caption.trim ()=== "" && !imgFile}
            className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-5 py-2 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#166fe5] disabled:opacity-60"
            onClick={createPost}
          >
            Post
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
              className="lucide lucide-send"
              aria-hidden="true"
            >
              <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
              <path d="m21.854 2.147-10.94 10.939" />
            </svg>
          </button>)
              :
        (  <button
            className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-5 py-2 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#166fe5] disabled:opacity-60"
            disabled
          >
            Posting....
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
              className="lucide lucide-send"
              aria-hidden="true"
            >
              <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
              <path d="m21.854 2.147-10.94 10.939" />
            </svg>
          </button>)}
        </div>
      </div>
    </div>
  );
}
