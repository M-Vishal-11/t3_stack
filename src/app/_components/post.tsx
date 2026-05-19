"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "~/trpc/react";

export function LatestPost() {
  const router = useRouter();
  const [name, setName] = useState("");

  const { data: latestPost, refetch } = api.post.getLatest.useQuery();

  const createPost = api.post.create.useMutation({
    onSuccess: async () => {
      setName("");
      await refetch();
      router.refresh();
    },
  });

  return (
    <div className="w-full max-w-xs">
      {latestPost ? (
        <p className="truncate">Your most recent post: {latestPost.name}</p>
      ) : (
        <p>You have no posts yet.</p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          createPost.mutate({ name });
        }}
        className="flex flex-col gap-2 mt-4"
      >
        <input
          type="text"
          placeholder="Title"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 text-black rounded-full"
        />
        <button
          type="submit"
          className="px-10 py-3 font-semibold transition rounded-full bg-white/10 hover:bg-white/20"
          disabled={createPost.isPending}
        >
          {createPost.isPending ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
