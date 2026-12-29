import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";
import { isClerkUserAdmin } from "@/lib/admin";
import { isPublishedBlogSlug } from "@/lib/blog-engagement";

const MAX_MESSAGE_LENGTH = 500;

type RouteContext = {
  params: Promise<{ slug: string; commentId: string }>;
};

export async function POST(request: Request, { params }: RouteContext) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    }
    if (!isClerkUserAdmin(user)) {
      return NextResponse.json(
        { error: "Only the blog admin can reply to comments." },
        { status: 403 }
      );
    }

    const { slug, commentId } = await params;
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
      return NextResponse.json({ error: "Reply cannot be empty." }, { status: 400 });
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Reply cannot exceed ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const commentRef = db
      .collection("blog_interactions")
      .doc(slug)
      .collection("comments")
      .doc(commentId);
    const commentSnapshot = await commentRef.get();
    if (!commentSnapshot.exists) {
      return NextResponse.json({ error: "Comment not found." }, { status: 404 });
    }

    const userName = user.fullName || user.username || user.firstName || "Nux Gajurel";
    const reply = {
      id: crypto.randomUUID(),
      user_id: user.id,
      user_name: userName,
      user_avatar: user.imageUrl || "/Nuxgajurel.jpg",
      message,
      created_at: new Date().toISOString(),
      is_admin: true,
    };

    await commentRef.update({
      replies: FieldValue.arrayUnion(reply),
    });

    return NextResponse.json({
      success: true,
      reply: {
        id: reply.id,
        userName: reply.user_name,
        userAvatar: reply.user_avatar,
        message: reply.message,
        createdAt: reply.created_at,
        isAdmin: true,
      },
    });
  } catch (error) {
    console.error("[Blog comment reply POST] Error:", error);
    return NextResponse.json({ error: "Failed to post admin reply." }, { status: 500 });
  }
}
