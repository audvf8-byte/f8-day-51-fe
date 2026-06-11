import { useEffect, useState, useCallback } from "react";

export interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

export function usePosts() {
  const [data, setData] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/posts");
      const dataAPI = await response.json();
      setData(dataAPI.data || []);
    } catch (error) {
      console.error("Lỗi gọi API:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getPosts();
  }, [getPosts]);

  return { data, isLoading, refetch: getPosts };
}
