'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, type FC, type MouseEvent } from 'react';
import { IconButton } from './IconButton';
import { CloseIcon } from './icons';
import styles from './MediaDialog.module.css';

export type Media = {
  caption: string;
  image: StaticImageData;
  /** Embeddable player URL, e.g. https://www.youtube-nocookie.com/embed/<id>. */
  videoUrl?: string;
  /** A video file hosted by this site, played natively. */
  videoFile?: string;
};

type MediaDialogProps = { media: Media; onClose: () => void };

const Player: FC<{ media: Media }> = ({ media }) => {
  const { caption, image, videoUrl, videoFile } = media;
  if (videoFile) return <video src={videoFile} aria-label={caption} controls autoPlay className={styles.video} />;
  if (videoUrl) return <iframe src={videoUrl} title={caption} allow="fullscreen" className={styles.video} />;
  return <Image src={image} alt={caption} sizes="100vw" className={styles.image} />;
};

/** Full-screen viewer. Mount it to open; it calls `onClose` when dismissed. */
export const MediaDialog: FC<MediaDialogProps> = ({ media, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const handleBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={media.caption}
      className={styles.dialog}
      onCancel={onClose}
      onClick={handleBackdropClick}
    >
      <IconButton label="Close" className={styles.close} onClick={onClose}>
        <CloseIcon />
      </IconButton>
      <Player media={media} />
      <p>{media.caption}</p>
    </dialog>
  );
};
