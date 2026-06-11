import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button";
import { useState } from "react";
import { 
  usePostDetail, 
  useDeletePost, 
  useComments, 
  useCreateComment, 
  useUpdateComment, 
  useDeleteComment 
} from "@/hooks";

function PostDetail() {
  const param = useParams();
  const postId = param.id;
  const navigate = useNavigate();

  // Post Hooks
  const { data: post, isLoading: isPostLoading } = usePostDetail(postId);
  const { deletePost } = useDeletePost();

  // Comments Hooks
  const { data: comments, isLoading: isCommentsLoading, refetch: refetchComments } = useComments(postId);
  const { createComment, isLoading: isCreatingComment } = useCreateComment();
  const { updateComment } = useUpdateComment();
  const { deleteComment } = useDeleteComment();

  // Local state for new comment form
  const [newCommentContent, setNewCommentContent] = useState("");

  if (isPostLoading || !post) {
    return (
      <div className="text-center mt-20 text-2xl font-bold">
        Đang tải dữ liệu bài viết...
      </div>
    );
  }

  // --- Handlers for Post ---
  const handleEditPost = () => {
    navigate(`/posts/${postId}/edit`);
  };

  const handleDeletePost = async () => {
    if (confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
      await deletePost(postId!);
      navigate("/posts");
    }
  };

  // --- Handlers for Comments ---
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentContent.trim()) return;

    await createComment(postId!, newCommentContent);
    setNewCommentContent("");
    refetchComments();
  };

  const handleEditComment = async (id: number) => {
    const newContent = prompt("Sửa bình luận:", "Nội dung cũ...");
    if (newContent && newContent.trim() !== "") {
      await updateComment(id, newContent);
      refetchComments();
    }
  };

  const handleDeleteComment = async (id: number) => {
    if (confirm("Bạn có chắc chắn muốn xóa bình luận này không?")) {
      await deleteComment(id);
      refetchComments();
    }
  };

  return (
    <div className="max-w-[1200px] w-[90%] mx-auto my-[4rem] p-[40px] rounded-[20px] border-2 border-[#161616] bg-[#fdfdfb]">
      <div className="flex flex-col sm:flex-row justify-between items-start mb-[1.5rem] gap-[20px]">
        <div>
          <h2 className="text-[32px] font-bold">{post.title}</h2>
          <p className="text-[14px] text-[#666] mt-[0.5rem]">
            Đăng ngày: {new Date(post.createdAt).toLocaleDateString("vi-VN")}
          </p>
        </div>
        <div className="flex gap-[10px]">
          <Button
            size="small"
            className="!bg-[#fdfdfb] !text-[#161616] hover:!bg-[#e0e0e0]"
            onClick={handleEditPost}
          >
            Sửa
          </Button>
          <Button
            size="small"
            className="!bg-[#ef5744] !text-white hover:!bg-[#d94a38]"
            onClick={handleDeletePost}
          >
            Xóa
          </Button>
        </div>
      </div>

      <p className="text-[16px] leading-[1.6] mb-[2rem] text-[#333] mt-[2rem]">
        {post.content}
      </p>
      <p className="text-[14px] font-semibold italic mb-[3rem]">
        POST ID: {postId}
      </p>

      <div className="mt-[4rem] border-t-2 border-[#161616] pt-[2rem]">
        <h3 className="text-[24px] font-semibold mb-[2rem]">
          Bình luận ({comments.length})
        </h3>

        {/* Form thêm comment */}
        <form
          className="mb-[3rem] flex flex-col gap-[10px]"
          onSubmit={handleSubmitComment}
        >
          <textarea
            rows={3}
            placeholder="Viết bình luận của bạn..."
            value={newCommentContent}
            onChange={(e) => setNewCommentContent(e.target.value)}
            required
            className="w-full px-[15px] py-[10px] rounded-[15px] border-2 border-[#161616] text-[16px] outline-none resize-y focus:border-[#f9b233]"
          ></textarea>
          <div className="flex justify-end">
            <Button type="submit" size="small" disabled={isCreatingComment}>
              {isCreatingComment ? "Đang gửi..." : "Gửi bình luận"}
            </Button>
          </div>
        </form>

        {isCommentsLoading ? (
          <div className="text-center italic">Đang tải bình luận...</div>
        ) : (
          <div className="flex flex-col gap-[2rem]">
            {comments.map((cmt) => (
              <div
                key={cmt.id}
                className="p-[1.5rem] border-2 border-[#161616] rounded-[15px] bg-white"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[14px] text-[#666] mb-[1rem] block">
                      {new Date(cmt.createdAt).toLocaleDateString("vi-VN")}
                    </span>
                  </div>
                  <div className="flex gap-[10px]">
                    <button
                      onClick={() => handleEditComment(cmt.id)}
                      className="text-[14px] font-semibold text-[#161616] hover:underline cursor-pointer"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDeleteComment(cmt.id)}
                      className="text-[14px] font-semibold text-[#ef5744] hover:underline cursor-pointer"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
                <p className="text-[16px] leading-[1.5] mt-[10px]">
                  {cmt.content}
                </p>
              </div>
            ))}
            
            {comments.length === 0 && (
              <div className="text-center text-[#666] italic mt-[1rem]">Chưa có bình luận nào. Hãy là người đầu tiên!</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default PostDetail;
