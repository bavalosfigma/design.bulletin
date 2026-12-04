import cardStyles from "@/components/BulletinImageCard.module.css";

type FeedGridPlaceholderProps = {
  className?: string;
};

/** Empty image cell — checkerboard frame only (no recycled artwork). */
export function FeedGridPlaceholder({ className }: FeedGridPlaceholderProps) {
  return (
    <div
      className={[cardStyles.card, className].filter(Boolean).join(" ")}
      data-feed-grid-placeholder
      aria-hidden
    >
      <figure className={cardStyles.imageFrame} data-image-frame />
    </div>
  );
}