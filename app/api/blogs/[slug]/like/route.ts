import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";
import { isPublishedBlogSlug } from "@/lib/blog-engagement";

type RouteContext = { params: Promise<{ slug: string }> };

export async function POST(_request: Request, { params }: RouteContext) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Please sign in to like this post." }, { status: 401 });
    }

    const { slug } = await params;
    if (!isPublishedBlogSlug(slug)) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    const db = getAdminDb();
    const blogRef = db.collection("blog_interactions").doc(slug);
    const userLikeRef = blogRef.collection("likes").doc(user.id);
    const liked = await db.runTransaction(async (transaction) => {
      const existingLike = await transaction.get(userLikeRef);
      if (existingLike.exists) {
        transaction.delete(userLikeRef);
        return false;
      }

      transaction.set(userLikeRef, {
        user_id: user.id,
        created_at: new Date().toISOString(),
        server_timestamp: FieldValue.serverTimestamp(),
      });
      return true;
    });

    const likeCount = await blogRef.collection("likes").count().get();
    return NextResponse.json({
      success: true,
      liked,
      likeCount: likeCount.data().count,
    });
  } catch (error) {
    console.error("[Blog like POST] Error:", error);
    return NextResponse.json({ error: "Failed to update like." }, { status: 500 });
  }
}
