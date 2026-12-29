"use client";

import { useEffect, useState } from "react";
import { useClerk, useSignIn, useUser } from "@clerk/nextjs";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  FiCornerDownRight,
  FiHeart,
  FiLoader,
  FiMessageCircle,
  FiSend,
} from "react-icons/fi";

interface BlogReply {
  id: string;
  userName: string;
  userAvatar: string;
  message: string;
  createdAt: string;
  isAdmin: boolean;
}

interface BlogComment extends BlogReply {
  replies: BlogReply[];
}

interface InteractionResponse {
  comments?: BlogComment[];
  likeCount?: number;
  liked?: boolean;
  isAdmin?: boolean;
  comment?: BlogComment;
  reply?: BlogReply;
  error?: string;
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogEngagement({ slug }: { slug: string }) {
  const { isLoaded, isSignedIn } = useUser();
  const clerk = useClerk();
  const { signIn } = useSignIn();
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [replySubmitting, setReplySubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoaded) return;

    let active = true;
    setLoading(true);
    setError(null);
    fetch(`/api/blogs/${encodeURIComponent(slug)}/comments`, { cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json()) as InteractionResponse;
        if (!response.ok) throw new Error(data.error || "Failed to load comments.");
        if (active) {
          setComments(data.comments || []);
          setLikeCount(data.likeCount || 0);
          setLiked(Boolean(data.liked));
          setIsAdmin(Boolean(data.isAdmin));
        }
      })
      .catch((fetchError: unknown) => {
        if (active) {
          setError(fetchError instanceof Error ? fetchError.message : "Failed to load comments.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, isLoaded, isSignedIn]);

  const handleProviderSignIn = async (strategy: "oauth_github" | "oauth_google") => {
    const returnUrl = `/blogs/${slug}`;

    try {
      if (signIn?.sso) {
        await signIn.sso({
          strategy,
          redirectUrl: returnUrl,
          redirectCallbackUrl: "/sso-callback",
        });
      } else {
        clerk.openSignIn({
          forceRedirectUrl: returnUrl,
          fallbackRedirectUrl: returnUrl,
          signUpForceRedirectUrl: returnUrl,
          signUpFallbackRedirectUrl: returnUrl,
        });
      }
    } catch (signInError) {
      console.error("Error initiating blog sign-in:", signInError);
      clerk.openSignIn({
        forceRedirectUrl: returnUrl,
        fallbackRedirectUrl: returnUrl,
        signUpForceRedirectUrl: returnUrl,
        signUpFallbackRedirectUrl: returnUrl,
      });
    }
  };

  const handleLike = async () => {
    if (!isSignedIn) {
      setError("Sign in below to like this post.");
      return;
    }
    if (liking) return;

    setLiking(true);
    setError(null);
    try {
      const response = await fetch(`/api/blogs/${encodeURIComponent(slug)}/like`, {
        method: "POST",
      });
      const data = (await response.json()) as InteractionResponse;
      if (!response.ok) throw new Error(data.error || "Failed to update like.");
      setLiked(Boolean(data.liked));
      setLikeCount(data.likeCount || 0);
    } catch (likeError) {
      setError(likeError instanceof Error ? likeError.message : "Failed to update like.");
    } finally {
      setLiking(false);
    }
  };

  const handleCommentSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isSignedIn) {
      setError("Sign in to comment on this post.");
      return;
    }
    if (!message.trim() || submitting) return;

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/blogs/${encodeURIComponent(slug)}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = (await response.json()) as InteractionResponse;
      if (!response.ok) throw new Error(data.error || "Failed to post comment.");
      const newComment = data.comment;
      if (newComment) setComments((previous) => [newComment, ...previous]);
      setMessage("");
    } catch (commentError) {
      setError(commentError instanceof Error ? commentError.message : "Failed to post comment.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReplySubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    commentId: string
  ) => {
    event.preventDefault();
    if (!isAdmin || !replyMessage.trim() || replySubmitting) return;

    setReplySubmitting(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/blogs/${encodeURIComponent(slug)}/comments/${encodeURIComponent(commentId)}/reply`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: replyMessage }),
        }
      );
      const data = (await response.json()) as InteractionResponse;
      if (!response.ok) throw new Error(data.error || "Failed to post reply.");
      const newReply = data.reply;
      if (newReply) {
        setComments((previous) =>
          previous.map((comment) =>
            comment.id === commentId
              ? { ...comment, replies: [...comment.replies, newReply] }
              : comment
          )
        );
      }
      setReplyMessage("");
      setReplyingTo(null);
    } catch (replyError) {
      setError(replyError instanceof Error ? replyError.message : "Failed to post reply.");
    } finally {
      setReplySubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="blog-comments-heading"
      className="mt-12 border-t border-gray-200 pt-8 dark:border-zinc-800"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2
          id="blog-comments-heading"
          className="flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white"
        >
          <FiMessageCircle aria-hidden="true" size={19} />
          Discussion
          <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
            ({comments.length})
          </span>
        </h2>
        <button
          type="button"
          onClick={handleLike}
          disabled={liking || !isLoaded}
          aria-pressed={liked}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${
            liked
              ? "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
              : "border-gray-200 text-gray-700 hover:border-rose-200 hover:text-rose-600 dark:border-zinc-700 dark:text-gray-300 dark:hover:text-rose-400"
          }`}
        >
          {liking ? (
            <FiLoader className="animate-spin" size={15} />
          ) : (
            <FiHeart className={liked ? "fill-current" : ""} size={15} />
          )}
          {likeCount} {likeCount === 1 ? "Like" : "Likes"}
        </button>
      </div>

      {!isSignedIn && isLoaded && (
        <div className="mt-5 space-y-4 rounded-2xl border border-neutral-200/80 bg-neutral-100/70 p-5 dark:border-neutral-800/80 dark:bg-neutral-900/60 sm:p-6">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Join the discussion
            </h3>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Sign in to like this post or leave a comment.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleProviderSignIn("oauth_github")}
              className="flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-neutral-200/90 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 shadow-xs transition-all hover:bg-neutral-50 active:scale-[0.99] dark:border-neutral-700/80 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-750"
            >
              <FaGithub size={18} className="text-neutral-900 dark:text-white" />
              GitHub
            </button>
            <button
              type="button"
              onClick={() => handleProviderSignIn("oauth_google")}
              className="flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-neutral-200/90 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 shadow-xs transition-all hover:bg-neutral-50 active:scale-[0.99] dark:border-neutral-700/80 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-750"
            >
              <FcGoogle size={18} />
              Google
            </button>
          </div>
        </div>
      )}

      {isSignedIn && (
        <form onSubmit={handleCommentSubmit} className="mt-5 space-y-3">
          <label htmlFor={`blog-comment-${slug}`} className="sr-only">
            Write a comment
          </label>
          <textarea
            id={`blog-comment-${slug}`}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Share your thoughts..."
            maxLength={500}
            rows={3}
            className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-500 dark:focus:ring-zinc-800"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-gray-400">{message.length}/500</span>
            <button
              type="submit"
              disabled={!message.trim() || submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
            >
              {submitting ? <FiLoader className="animate-spin" size={14} /> : <FiSend size={14} />}
              Comment
            </button>
          </div>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-7 space-y-5">
        {loading && (
          <div className="flex items-center gap-2 py-4 text-sm text-gray-500 dark:text-gray-400">
            <FiLoader className="animate-spin" size={15} />
            Loading discussion...
          </div>
        )}
        {!loading && comments.length === 0 && (
          <p className="py-3 text-sm text-gray-500 dark:text-gray-400">
            No comments yet. Start the conversation.
          </p>
        )}
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-xl border border-gray-200/80 p-4 dark:border-zinc-800"
          >
            <div className="flex items-start gap-3">
              {comment.userAvatar ? (
                <Image
                  src={comment.userAvatar}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700 dark:bg-zinc-700 dark:text-gray-200">
                  {comment.userName.trim().charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {comment.userName}
                  </span>
                  {comment.isAdmin && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                      Author
                    </span>
                  )}
                  <time className="text-xs text-gray-400" dateTime={comment.createdAt}>
                    {formatDate(comment.createdAt)}
                  </time>
                </div>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-gray-700 dark:text-gray-300">
                  {comment.message}
                </p>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setReplyingTo(replyingTo === comment.id ? null : comment.id);
                      setReplyMessage("");
                      setError(null);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    <FiCornerDownRight size={13} />
                    {replyingTo === comment.id ? "Cancel reply" : "Reply as admin"}
                  </button>
                )}

                {isAdmin && replyingTo === comment.id && (
                  <form
                    onSubmit={(event) => handleReplySubmit(event, comment.id)}
                    className="mt-3 space-y-2"
                  >
                    <textarea
                      value={replyMessage}
                      onChange={(event) => setReplyMessage(event.target.value)}
                      placeholder={`Reply to ${comment.userName}...`}
                      maxLength={500}
                      rows={2}
                      className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={!replyMessage.trim() || replySubmitting}
                        className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
                      >
                        {replySubmitting ? (
                          <FiLoader className="animate-spin" size={12} />
                        ) : (
                          <FiSend size={12} />
                        )}
                        Reply
                      </button>
                    </div>
                  </form>
                )}

                {comment.replies.length > 0 && (
                  <div className="mt-4 space-y-3 border-l-2 border-gray-200 pl-3 dark:border-zinc-700">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="flex items-start gap-2.5">
                        {reply.userAvatar ? (
                          <Image
                            src={reply.userAvatar}
                            alt=""
                            width={28}
                            height={28}
                            unoptimized
                            className="h-7 w-7 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold dark:bg-zinc-700">
                            {reply.userName.trim().charAt(0).toUpperCase()}
                          </span>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2">
                            <span className="text-xs font-semibold text-gray-900 dark:text-white">
                              {reply.userName}
                            </span>
                            {reply.isAdmin && (
                              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                                Author
                              </span>
                            )}
                            <time className="text-[11px] text-gray-400" dateTime={reply.createdAt}>
                              {formatDate(reply.createdAt)}
                            </time>
                          </div>
                          <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-5 text-gray-700 dark:text-gray-300">
                            {reply.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
