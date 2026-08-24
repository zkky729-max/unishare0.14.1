import { useState } from "react";

import PostHeader from "./PostHeader";
import PostContent from "./PostContent";
import PostMedia from "./PostMedia";
import PostFooter from "./PostFooter";
import PostActions from "./PostActions";
import AcademicPostInfo from "./AcademicPostInfo";

import DeletePostDialog from "./DeletePostDialog";
import EditPostDialog from "./EditPostDialog";

import CommentsList from "../comments/components/CommentsList";

import { useFeed } from "../context/FeedContext";

import type { Post } from "../types/post";

// =====================================================
// Props
// =====================================================

interface Props {
  post: Post;
}

// =====================================================
// Component
// =====================================================

export default function PostCard({
  post,
}: Props) {
  const {
    deletePost,
    updatePost,
  } = useFeed();

  // ===================================================
  // UI State
  // ===================================================

  const [showComments, setShowComments] =
    useState(false);

  const [showDeleteDialog, setShowDeleteDialog] =
    useState(false);

  const [showEditDialog, setShowEditDialog] =
    useState(false);

  const [deleting, setDeleting] =
    useState(false);

  const [updating, setUpdating] =
    useState(false);

  // ===================================================
  // Delete
  // ===================================================

  async function confirmDelete() {
    try {
      setDeleting(true);

      await deletePost(post.id);
    } catch (error) {
      console.error(
        "DELETE POST ERROR:",
        error
      );
    } finally {
      setDeleting(false);
      setShowDeleteDialog(false);
    }
  }

  // ===================================================
  // Update
  // ===================================================

  async function confirmUpdate(
    content: string
  ) {
    try {
      setUpdating(true);

      await updatePost({
        id: post.id,
        content,
      });
    } catch (error) {
      console.error(
        "UPDATE POST ERROR:",
        error
      );
    } finally {
      setUpdating(false);
      setShowEditDialog(false);
    }
  }

  // ===================================================
  // Images
  // ===================================================

  const images =
    post.images_urls &&
    post.images_urls.length > 0
      ? post.images_urls
      : post.image
        ? [post.image]
        : [];

  // ===================================================
  // PDF
  // ===================================================

  const pdfUrl =
    post.pdf_url ??
    post.pdf ??
    undefined;

  // ===================================================
  // Render
  // ===================================================

  return (
    <>
      <article
        dir="rtl"
        className="
          group
          overflow-hidden
          rounded-[28px]
          border
          border-slate-200/80
          bg-white
          shadow-[0_4px_24px_rgba(15,23,42,0.05)]
          transition-all
          duration-300
          hover:-translate-y-[2px]
          hover:border-indigo-200
          hover:shadow-[0_18px_45px_rgba(79,70,229,0.10)]
        "
      >
        {/* ================================================= */}
        {/* Top Accent */}
        {/* ================================================= */}

        <div
          className="
            h-[3px]
            w-full
            bg-gradient-to-r
            from-indigo-500
            via-violet-500
            to-blue-500
          "
        />

        {/* ================================================= */}
        {/* Main */}
        {/* ================================================= */}

        <div
          className="
            px-4
            pb-4
            pt-5
            sm:px-6
            sm:pb-5
            sm:pt-6
          "
        >
          {/* ================================================= */}
          {/* Header */}
          {/* ================================================= */}

          <PostHeader
            author={post.author}
            createdAt={post.createdAt}
            isOwner={post.isOwner}
            onEdit={() =>
              setShowEditDialog(true)
            }
            onDelete={() =>
              setShowDeleteDialog(true)
            }
          />

          {/* ================================================= */}
          {/* Academic Information */}
          {/* ================================================= */}

          {(post.academicType ||
            post.subjectName ||
            post.teacherName ||
            post.semesterName ||
            post.moduleName) && (
            <div className="mt-5">
              <AcademicPostInfo
                subjectName={
                  post.subjectName
                }
                teacherName={
                  post.teacherName
                }
                academicYear={
                  post.academicYear
                }
                semesterName={
                  post.semesterName
                }
                moduleName={
                  post.moduleName
                }
                academicType={
                  post.academicType
                }
              />
            </div>
          )}

          {/* ================================================= */}
          {/* Content */}
          {/* ================================================= */}

          <PostContent
            content={post.content}
          />

          {/* ================================================= */}
          {/* Media */}
          {/* ================================================= */}

          <PostMedia
            images={images}
            pdf={pdfUrl}
            pdfName={post.pdf_name}
          />

          {/* ================================================= */}
          {/* Statistics */}
          {/* ================================================= */}

          <div className="mt-5">
            <PostFooter
              likes={post.likes}
              comments={post.comments}
              shares={post.shares}
            />
          </div>
        </div>

        {/* ================================================= */}
        {/* Actions */}
        {/* ================================================= */}

        <div
          className="
            border-t
            border-slate-100
            bg-slate-50/30
          "
        >
          <PostActions
            postId={post.id}
            showComments={showComments}
            onComment={() =>
              setShowComments(
                (previous) =>
                  !previous
              )
            }
            onShare={() => {}}
          />
        </div>

        {/* ================================================= */}
        {/* Comments */}
        {/* ================================================= */}

        {showComments && (
          <div
            className="
              border-t
              border-slate-100
              bg-slate-50/60
              px-4
              py-5
              sm:px-6
            "
          >
            <CommentsList
              postId={post.id}
            />
          </div>
        )}
      </article>

      {/* ================================================= */}
      {/* Delete Dialog */}
      {/* ================================================= */}

      <DeletePostDialog
        open={showDeleteDialog}
        loading={deleting}
        onClose={() =>
          setShowDeleteDialog(false)
        }
        onConfirm={confirmDelete}
      />

      {/* ================================================= */}
      {/* Edit Dialog */}
      {/* ================================================= */}

      <EditPostDialog
        open={showEditDialog}
        loading={updating}
        initialContent={post.content}
        onClose={() =>
          setShowEditDialog(false)
        }
        onSave={confirmUpdate}
      />
    </>
  );
}