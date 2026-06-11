import { useState } from "react";
import { Post } from "./use-posts";

export function useCreatePost() {
  const [isLoading, setIsLoading] = useState(false);

  const createPost = async (title: string, content: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();
      return data.data; // The created post
    } catch (error) {
      console.error("Error creating post:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { createPost, isLoading };
}

export function useUpdatePost() {
  const [isLoading, setIsLoading] = useState(false);

  const updatePost = async (id: number | string, title: string, content: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3000/api/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();
      return data.data; // The updated post
    } catch (error) {
      console.error("Error updating post:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { updatePost, isLoading };
}

export function useDeletePost() {
  const [isLoading, setIsLoading] = useState(false);

  const deletePost = async (id: number | string) => {
    setIsLoading(true);
    try {
      await fetch(`http://localhost:3000/api/posts/${id}`, {
        method: "DELETE",
      });
      // 204 response has no body
      return true;
    } catch (error) {
      console.error("Error deleting post:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { deletePost, isLoading };
}
