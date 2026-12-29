import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";
import { isClerkUserAdmin } from "@/lib/admin";
import { isPublishedBlogSlug } from "@/lib/blog-engagement";

const MAX_MESSAGE_LENGTH = 500;
const MAX_COMMENTS = 100;

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { slug } = await params;
    if (!isPublishedBlogSlug(slug)) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    const user = await currentUser();
    const db = getAdminDb();
    const blogRef = db.collection("blog_interactions").doc(slug);
    const [commentsSnapshot, likeCountSnapshot, userLike] = await Promise.all([
      blogRef.collection("comments").orderBy("created_at", "desc").limit(MAX_COMMENTS).get(),
      blogRef.collection("likes").count().get(),
      user ? blogRef.collection("likes").doc(user.id).get() : Promise.resolve(null),
    ]);

    const comments = commentsSnapshot.docs.map((doc) => {
      const data = doc.data();
      const replies = Array.isArray(data.replies) ? data.replies : [];
      return {
        id: doc.id,
        userName: data.user_name || "Anonymous",
        userAvatar: data.user_avatar || "",
        message: data.message || "",
        createdAt: data.created_at || "",
        isAdmin: Boolean(data.is_admin),
        replies: replies.map((reply) => ({
          id: reply.id,
          userName: reply.user_name || "Nux Gajurel",
          userAvatar: reply.user_avatar || "",
          message: reply.message || "",
          createdAt: reply.created_at || "",
          isAdmin: Boolean(reply.is_admin),
        })),
      };
    });

    return NextResponse.json(
      {
        comments,
        likeCount: likeCountSnapshot.data().count,
        liked: Boolean(userLike?.exists),
        isAdmin: Boolean(user && isClerkUserAdmin(user)),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[Blog comments GET] Error:", error);
    return NextResponse.json({ error: "Failed to load blog comments." }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: RouteContext) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Please sign in to comment." }, { status: 401 });
    }

    const { slug } = await params;
    if (!isPublishedBlogSlug(slug)) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const message =
      typeof body === "object" && body !== null && "message" in body &&
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!message) {
      return NextResponse.json({ error: "Comment cannot be empty." }, { status: 400 });
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Comment cannot exceed ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 }
      );
    }

    const userName =
      user.fullName ||
      user.username ||
      user.firstName ||
      user.emailAddresses[0]?.emailAddress.split("@")[0] ||
      "Anonymous";
    const createdAt = new Date().toISOString();
    const commentData = {
      user_id: user.id,
      user_name: userName,
      user_avatar: user.imageUrl || "",
      message,
      created_at: createdAt,
      is_admin: isClerkUserAdmin(user),
      replies: [],
      server_timestamp: FieldValue.serverTimestamp(),
    };

    const commentRef = await getAdminDb()
      .collection("blog_interactions")
      .doc(slug)
      .collection("comments")
      .add(commentData);

    return NextResponse.json({
      success: true,
      comment: {
        id: commentRef.id,
        userName: commentData.user_name,
        userAvatar: commentData.user_avatar,
        message: commentData.message,
        createdAt,
        isAdmin: commentData.is_admin,
        replies: [],
      },
    });
  } catch (error) {
    console.error("[Blog comments POST] Error:", error);
    return NextResponse.json({ error: "Failed to post comment." }, { status: 500 });
  }
}
