'use client';

import { useState, type ChangeEvent, type FC } from 'react';
import { MAX_VIDEO_BYTES, MAX_VIDEO_MB, videoExtensions } from '@/core/testimonies/testimony';
import { InputField } from '@/shared/forms/Field';
import { UploadIcon } from '@/shared/ui/icons';
import pillStyles from '@/shared/ui/pillTabs.module.css';
import styles from './VideoPicker.module.css';

type VideoMode = 'none' | 'link' | 'upload';

type VideoPickerProps = { linkError?: string; fileError?: string };

const MODES: { id: VideoMode; label: string }[] = [
  { id: 'none', label: 'No video' },
  { id: 'link', label: 'Paste a link' },
  { id: 'upload', label: 'Upload a file' },
];

const PROMPT = 'Choose a video file or drag it here';

const formatMegabytes = (bytes: number): string => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export const VideoPicker: FC<VideoPickerProps> = ({ linkError, fileError }) => {
  const [mode, setMode] = useState<VideoMode>('none');
  const [fileLabel, setFileLabel] = useState(PROMPT);
  const [sizeError, setSizeError] = useState<string>();

  const chooseMode = (nextMode: VideoMode) => {
    setMode(nextMode);
    setFileLabel(PROMPT);
    setSizeError(undefined);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const isTooLarge = file !== undefined && file.size > MAX_VIDEO_BYTES;
    if (isTooLarge) event.target.value = '';
    setSizeError(isTooLarge ? `${file.name} is too large. Choose a file under ${MAX_VIDEO_MB} MB.` : undefined);
    setFileLabel(file && !isTooLarge ? `${file.name} · ${formatMegabytes(file.size)}` : PROMPT);
  };

  const uploadError = sizeError ?? fileError;

  return (
    <fieldset className={styles.picker}>
      <legend className={styles.legend}>
        Add a video <span className={styles.hint}>Optional</span>
      </legend>
      <input type="hidden" name="videoMode" value={mode} />
      <div role="group" aria-label="Video option" className={pillStyles.tabs}>
        {MODES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === mode}
            className={pillStyles.tab}
            onClick={() => chooseMode(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {mode === 'link' && (
        <InputField
          label="YouTube or Google Drive link"
          name="videoLink"
          type="url"
          placeholder="https://youtube.com/watch?v=…"
          error={linkError}
        />
      )}
      {mode === 'upload' && (
        <>
          <label className={styles.drop}>
            <input
              type="file"
              name="videoFile"
              accept={[...videoExtensions.keys()].join(',')}
              aria-invalid={uploadError ? true : undefined}
              onChange={handleFileChange}
            />
            <UploadIcon />
            <b>{fileLabel}</b>
            <span>MP4 or MOV, up to {MAX_VIDEO_MB} MB</span>
          </label>
          {uploadError && (
            <p role="alert" className={styles.error}>
              {uploadError}
            </p>
          )}
        </>
      )}
    </fieldset>
  );
};
