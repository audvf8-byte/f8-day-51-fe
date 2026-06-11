import { useNavigate } from "react-router-dom";
import Pagination from "../../components/Pagination";
import Button from "../../components/Button";
import { usePosts, useDeletePost } from "@/hooks";

type Post = {
  id: number;
  title: string;
  createdAt: string;
};

function Posts() {
  const navigate = useNavigate();
  const numPage = 1;

  const { data: result, isLoading, refetch } = usePosts();
  const { deletePost } = useDeletePost();

  const openDetailPost = (postId: number) => {
    navigate(`/posts/${postId}`);
  };

  const handleEdit = (e: React.MouseEvent, postId: number) => {
    e.stopPropagation();
    navigate(`/posts/${postId}/edit`);
  };

  const handleDelete = async (e: React.MouseEvent, postId: number) => {
    e.stopPropagation();
    if (confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
      await deletePost(postId);
      refetch();
    }
  };

  return (
    <div className="w-[90%] max-w-[1200px] mx-auto py-[60px] px-[30px] rounded-[20px] border-2 border-[#161616] bg-[#fdfdfb]">
      <div className="text-center mb-[50px]">
        <h2 className="text-[50px] font-semibold">Danh sách bài viết</h2>
      </div>

      <div className="flex justify-end mb-[30px]">
        <Button onClick={() => navigate("/posts/new")}>
          + Tạo bài viết mới
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center mt-10 text-xl font-semibold">
          Đang tải danh sách bài viết...
        </div>
      ) : (
        <div className="flex flex-col gap-[20px]">
          {result.map((post) => (
            <div
              key={post.id}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-[20px] rounded-[20px] border-2 border-[#161616] bg-white cursor-pointer hover:-translate-y-[2px] transition-all duration-200 hover:shadow-[5px_5px_0_0_#161616]"
              onClick={() => openDetailPost(post.id)}
            >
              <div>
                <h3 className="text-[20px] font-semibold">{post.title}</h3>
                <span className="text-[14px] text-[#666] mt-[10px] block">
                  Đăng ngày:{" "}
                  {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>

              <div className="flex gap-[10px] mt-[15px] sm:mt-0">
                <Button
                  size="small"
                  className="!bg-[#fdfdfb] !text-[#161616] hover:!bg-[#e0e0e0]"
                  onClick={(e) => handleEdit(e, post.id)}
                >
                  Sửa
                </Button>
                <Button
                  size="small"
                  className="!bg-[#ef5744] !text-white hover:!bg-[#d94a38]"
                  onClick={(e) => handleDelete(e, post.id)}
                >
                  Xóa
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* <Pagination
        currentPage={numPage}
        totalPages={5}
        onPageChange={() => {}}
      /> */}
    </div>
  );
}

export default Posts;
