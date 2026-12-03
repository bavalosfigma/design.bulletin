import { pickUploader } from "@/lib/pickUploader";
import styles from "./BulletinUploadCredit.module.css";

type BulletinUploadCreditProps = {
  seed: string;
  name?: string;
};

export function BulletinUploadCredit({ seed, name }: BulletinUploadCreditProps) {
  const displayName = name ?? pickUploader(seed);

  return (
    <p className={styles.uploadCredit}>
      <span className={styles.uploadCreditLabel}>Uploaded by</span>
      <span className={styles.uploadCreditName}>{displayName}</span>
    </p>
  );
}