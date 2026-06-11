import { useState } from "react";

export function useCreateComment() {
  const [isLoading, setIsLoading] = useState(false);

  const createComment = async (postId: string | number, content: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId: Number(postId), content }),
      });
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error creating comment:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { createComment, isLoading };
}

export function useUpdateComment() {
  const [isLoading, setIsLoading] = useState(false);

  const updateComment = async (id: number | string, content: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3000/api/comments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error updating comment:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { updateComment, isLoading };
}

export function useDeleteComment() {
  const [isLoading, setIsLoading] = useState(false);

  const deleteComment = async (id: number | string) => {
    setIsLoading(true);
    try {
      await fetch(`http://localhost:3000/api/comments/${id}`, {
        method: "DELETE",
      });
      return true;
    } catch (error) {
      console.error("Error deleting comment:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteComment, isLoading };
}
