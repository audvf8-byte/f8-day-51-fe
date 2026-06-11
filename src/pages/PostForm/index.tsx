import { useCreatePost, usePostDetail, useUpdatePost } from "@/hooks";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";

function PostForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const { data: postDetail, isLoading: isFetching } = usePostDetail(
    isEditing ? id : undefined,
  );
  const { createPost, isLoading: isCreating } = useCreatePost();
  const { updatePost, isLoading: isUpdating } = useUpdatePost();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (isEditing && postDetail) {
      setTitle(postDetail.title || "");
      setContent(postDetail.content || "");
    }
  }, [isEditing, postDetail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      await updatePost(id!, title, content);
    } else {
      await createPost(title, content);
    }
    navigate("/posts");
  };

  if (isEditing && isFetching) {
    return (
      <div className="text-center mt-20 text-2xl font-bold">
        Đang tải dữ liệu...
      </div>
    );
  }

  const isSubmitting = isCreating || isUpdating;

  return (
    <div className="w-[90%] max-w-[1200px] mx-auto py-[60px] px-[30px] rounded-[20px] border-2 border-[#161616] bg-[#fdfdfb]">
      <div className="mb-[30px]">
        <h2 className="text-[40px] font-semibold">
          {isEditing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
        </h2>
      </div>

      <form className="flex flex-col gap-[20px]" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-[10px]">
          <label htmlFor="title" className="text-[18px] font-semibold">
            Tiêu đề
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Nhập tiêu đề bài viết..."
            className="w-full px-[20px] py-[15px] rounded-[15px] border-2 border-[#161616] text-[18px] outline-none focus:border-[#f9b233]"
          />
        </div>

        <div className="flex flex-col gap-[10px]">
          <label htmlFor="content" className="text-[18px] font-semibold">
            Nội dung
          </label>
          <textarea
            id="content"
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            placeholder="Nội dung bài viết..."
            className="w-full px-[20px] py-[15px] rounded-[15px] border-2 border-[#161616] text-[18px] outline-none resize-y focus:border-[#f9b233]"
          ></textarea>
        </div>

        <div className="flex gap-[20px] mt-[20px]">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Đang xử lý..."
              : isEditing
                ? "Cập nhật bài viết"
                : "Lưu bài viết"}
          </Button>
          <Button
            type="button"
            onClick={() => navigate(-1)}
            className="!bg-[#fdfdfb] !text-[#161616] hover:!bg-[#e0e0e0]"
            disabled={isSubmitting}
          >
            Hủy
          </Button>
        </div>
      </form>
    </div>
  );
}

export default PostForm;
