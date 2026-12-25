'use client';

import { useState, type FC } from 'react';
import { galleryVideoCategories, galleryVideoCategoryLabels } from '@/core/gallery/galleryVideo';
import { toYouTubeEmbedUrl } from '@/core/video/videoLink';
import { InputField, SelectField } from '@/shared/forms/Field';
import { FormShell } from '@/shared/forms/FormShell';
import { SubmissionSuccess } from '@/shared/forms/SubmissionSuccess';
import { useSubmission } from '@/shared/forms/useSubmission';
import { addGalleryVideo } from './galleryActions';
import styles from './GalleryManager.module.css';

export const AddVideoForm: FC = () => {
  const { formRef, handleSubmit, reset, isPending, isSubmitted, errorMessage, fieldErrors } =
    useSubmission(addGalleryVideo);
  const [link, setLink] = useState('');
  const embedUrl = toYouTubeEmbedUrl(link);

  if (isSubmitted) {
    return (
      <div className={styles.add}>
        <SubmissionSuccess
          title="Video added"
          message="It’s now in the gallery on the website."
          resetLabel="Add another"
          onReset={() => {
            setLink('');
            reset();
          }}
        />
      </div>
    );
  }

  return (
    <div className={styles.add}>
      <FormShell
        ref={formRef}
        onSubmit={handleSubmit}
        submitLabel="Save to gallery"
        isPending={isPending}
        errorMessage={errorMessage}
      >
        <div className={styles.intro}>
          <h2 className={styles.subtitle}>Add a video</h2>
          <p>
            1. Upload the video to the ministry’s YouTube channel (public or unlisted). 2. Paste its link here.
          </p>
        </div>
        <InputField label="Title" name="title" full required error={fieldErrors.title} />
        <SelectField
          label="Category"
          name="category"
          options={galleryVideoCategories}
          optionLabels={galleryVideoCategoryLabels}
          full
          required
          error={fieldErrors.category}
        />
        <InputField label="Event or year" name="event" placeholder="e.g. Berlin 2027" full error={fieldErrors.event} />
        <InputField
          label="YouTube link"
          name="url"
          type="url"
          placeholder="https://youtube.com/watch?v=…"
          full
          required
          error={fieldErrors.embedUrl}
          value={link}
          onChange={(event) => setLink(event.target.value)}
        />
        {embedUrl && (
          <iframe src={embedUrl} title="Video preview" allow="fullscreen" className={styles.preview} />
        )}
      </FormShell>
    </div>
  );
};
