import { useEffect, useState, useCallback } from "react";

export interface Comment {
  id: number;
  postId: number;
  content: string;
  createdAt: string;
}

export function useComments(postId: string | number | undefined) {
  const [data, setData] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getComments = useCallback(async () => {
    if (!postId) return;
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/comments");
      const dataAPI = await response.json();
      
      const allComments: Comment[] = dataAPI.data || [];
      // Frontend filtering based on postId
      const filtered = allComments.filter((cmt) => cmt.postId === Number(postId));
      setData(filtered);
    } catch (error) {
      console.error("Lỗi gọi API comments:", error);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    getComments();
  }, [getComments]);

  return { data, isLoading, refetch: getComments };
}
