'use client';

import { useEffect, useRef, useState, useTransition, type FC, type FormEvent } from 'react';
import { canSetStatus, publicName, uploadedVideoUrl, type Testimony, type TestimonyStatus } from '@/core/testimonies/testimony';
import { TextareaField } from '@/shared/forms/Field';
import { Button } from '@/shared/ui/Button';
import { IconButton } from '@/shared/ui/IconButton';
import { CloseIcon } from '@/shared/ui/icons';
import { StatusPill } from './StatusPill';
import { saveTestimonyText } from './testimonyActions';
import styles from './TestimonyDrawer.module.css';
import { formatDay } from './testimonyFilters';

type TestimonyDrawerProps = {
  testimony: Testimony;
  isPending: boolean;
  onSetStatus: (status: TestimonyStatus) => void;
  onClose: () => void;
};

const Video: FC<{ testimony: Testimony }> = ({ testimony: { id, name, video } }) => {
  if (!video) return null;
  const title = `Video from ${name}`;
  return video.kind === 'file' ? (
    <video src={uploadedVideoUrl(id)} aria-label={title} controls preload="metadata" className={styles.video} />
  ) : (
    <iframe src={video.embedUrl} title={title} allow="fullscreen" className={styles.video} />
  );
};

/** Mount it to open; it calls `onClose` when dismissed. */
export const TestimonyDrawer: FC<TestimonyDrawerProps> = ({ testimony, isPending, onSetStatus, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [saveMessage, setSaveMessage] = useState('');
  const [isSaving, startSaving] = useTransition();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('text') ?? '');
    startSaving(async () => {
      try {
        await saveTestimonyText(testimony.id, text);
        setSaveMessage('Edits saved.');
      } catch {
        setSaveMessage('Not saved. The text can’t be empty or over 5,000 characters.');
      }
    });
  };

  const { id, name, email, place, source, text, video, hasPermission, status } = testimony;
  const isFeatured = status === 'featured';
  const canPublish = canSetStatus(testimony, 'approved');

  return (
    <dialog
      ref={dialogRef}
      data-tone="light"
      aria-label={`Testimony from ${name}`}
      className={styles.drawer}
      onCancel={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <StatusPill status={status} />
            <h2 className={styles.title}>{name}</h2>
          </div>
          <IconButton label="Close" className={styles.close} onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </header>
        <div className={styles.body}>
          <Video testimony={testimony} />
          <dl className={styles.details}>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${email}`}>{email}</a>
            </dd>
            <dt>Shown as</dt>
            <dd>{publicName(testimony)}</dd>
            <dt>Location</dt>
            <dd>{place || '—'}</dd>
            <dt>Source</dt>
            <dd>{source}</dd>
            <dt>Submitted</dt>
            <dd>{formatDay(testimony)}</dd>
            {video && (
              <>
                <dt>Video</dt>
                <dd>{video.kind === 'link' ? video.url : video.originalName}</dd>
              </>
            )}
            <dt>Permission</dt>
            <dd>{hasPermission ? 'Given' : <b className={styles.denied}>Not given · cannot be published</b>}</dd>
          </dl>
          <form id={`edit-${id}`} onSubmit={handleSave}>
            <TextareaField
              label="Testimony text"
              hint="Light edits only (spelling, length)"
              name="text"
              rows={7}
              defaultValue={text}
              onChange={() => setSaveMessage('')}
            />
          </form>
          <p role="status" className={styles.saveMessage}>
            {saveMessage}
          </p>
        </div>
        <footer className={styles.footer}>
          <Button
            variant="forest"
            size="compact"
            disabled={isPending || !canPublish || status === 'approved'}
            onClick={() => onSetStatus('approved')}
          >
            Approve
          </Button>
          <Button
            variant="gold"
            size="compact"
            disabled={isPending || !canPublish}
            onClick={() => onSetStatus(isFeatured ? 'approved' : 'featured')}
          >
            {isFeatured ? 'Unfeature' : 'Feature'}
          </Button>
          <Button
            variant="outline"
            size="compact"
            disabled={isPending || status === 'rejected'}
            onClick={() => onSetStatus('rejected')}
          >
            Reject
          </Button>
          <Button type="submit" form={`edit-${id}`} variant="outline" size="compact" disabled={isSaving}>
            {isSaving ? 'Saving…' : 'Save edits'}
          </Button>
        </footer>
      </div>
    </dialog>
  );
};
