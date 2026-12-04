"use client";

import Image from "next/image";
import { useState } from "react";
import { ArticleLink } from "@/components/ArticleLink";
import { FeedWebmGraphicArt } from "@/components/FeedWebmGraphicArt";
import { MediaLightbox } from "@/components/MediaLightbox";
import { withBasePath } from "@/lib/withBasePath";
import type { FeedPostView } from "@/lib/feedPostView";
import styles from "./FeedPost.module.css";

function PostTitle({
  post,
  onOpenImage,
}: {
  post: FeedPostView;
  onOpenImage: () => void;
}) {
  if (post.link?.kind === "article") {
    return (
      <ArticleLink articleId={post.link.articleId} className={styles.titleLink}>
        {post.title}
      </ArticleLink>
    );
  }

  if (post.link?.kind === "image") {
    return (
      <button type="button" className={styles.titleLink} onClick={onOpenImage}>
        {post.title}
      </button>
    );
  }

  return <>{post.title}</>;
}

export function FeedPost({ post }: { post: FeedPostView }) {
  const [imageOpen, setImageOpen] = useState(false);
  const imageLink = post.link?.kind === "image" ? post.link : null;

  return (
    <article className={styles.post} data-feed-post>
      <div className={styles.fields}>
        <p className={styles.field}>
          <span className={styles.label}>No.</span>
          <span className={styles.value}>{post.number}</span>
        </p>
        <p className={styles.field}>
          <span className={styles.label}>Title.</span>
          <span className={styles.value}>
            <PostTitle post={post} onOpenImage={() => setImageOpen(true)} />
          </span>
        </p>
        <p className={styles.field}>
          <span className={styles.label}>Description.</span>
          <span className={styles.value}>{post.description}</span>
        </p>
        <p className={styles.field}>
          <span className={styles.label}>Posted by.</span>
          <span className={styles.value}>{post.postedBy}</span>
        </p>
        <p className={styles.field}>
          <span className={styles.label}>Type.</span>
          <span className={styles.value}>{post.type}</span>
        </p>
        <p className={`${styles.field} ${styles.fieldDate}`}>
          <span className={styles.label}>Upload date.</span>
          <span className={styles.value}>{post.date}</span>
        </p>
      </div>
      {post.graphic ? (
        <FeedWebmGraphicArt
          src={post.graphic.src}
          className={styles.graphicCol1}
        />
      ) : null}
      {post.image ? (
        <figure
          className={
            post.image.size === "small" ? styles.imageSmall : styles.imageLarge
          }
        >
          {post.image.pattern ? (
            <span className={styles.pattern} aria-hidden />
          ) : (
            <Image
              src={withBasePath(post.image.src)}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
            />
          )}
        </figure>
      ) : null}
      {imageLink ? (
        <MediaLightbox
          open={imageOpen}
          onClose={() => setImageOpen(false)}
          slides={imageLink.slides}
          label={imageLink.label}
        />
      ) : null}
    </article>
  );
}
