import { useEffect, useState, useCallback } from "react";
import { Post } from "./use-posts";

export function usePostDetail(postId: string | undefined) {
  const [data, setData] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const getPostDetail = useCallback(async () => {
    if (!postId) return;
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3000/api/posts/${postId}`);
      if (!response.ok) {
        if (response.status === 404) {
          setData(null);
          return;
        }
      }
      const dataAPI = await response.json();
      setData(dataAPI.data);
    } catch (error) {
      console.error("Lỗi gọi API:", error);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    getPostDetail();
  }, [getPostDetail]);

  return { data, isLoading, refetch: getPostDetail };
}
