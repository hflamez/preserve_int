import type { FC, ReactNode } from 'react';

type IconProps = { size?: number };

const createStrokeIcon = (paths: ReactNode, defaultSize: number, strokeWidth = 1.8) => {
  const Icon: FC<IconProps> = ({ size = defaultSize }) => {
    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${defaultSize} ${defaultSize}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths}
      </svg>
    );
  };
  return Icon;
};

export const MenuIcon = createStrokeIcon(<path d="M2 5H18M2 10H18M2 15H12" />, 20);
export const CloseIcon = createStrokeIcon(<path d="M3 3L15 15M15 3L3 15" />, 18);
export const ChevronLeftIcon = createStrokeIcon(<path d="M11 3L5 9L11 15" />, 18);
export const ChevronRightIcon = createStrokeIcon(<path d="M7 3L13 9L7 15" />, 18);
export const PlusIcon = createStrokeIcon(<path d="M8 2V14M2 8H14" />, 16);
export const CheckIcon = createStrokeIcon(<path d="M7 14.5L12 19.5L21 9" />, 28, 2.6);
export const ClockIcon = createStrokeIcon(
  <>
    <circle cx="11" cy="11" r="9" />
    <path d="M11 6V11L14 13" />
  </>,
  22,
);
export const UploadIcon = createStrokeIcon(<path d="M14 19V6M8 11L14 5L20 11M5 21V23H23V21" />, 28, 2);
export const MessageIcon = createStrokeIcon(<path d="M3 4H15V12H8L4.5 15V12H3Z" />, 18, 1.6);
export const MediaIcon = createStrokeIcon(
  <path d="M4.5 3.5H13.5Q15.5 3.5 15.5 5.5V12.5Q15.5 14.5 13.5 14.5H4.5Q2.5 14.5 2.5 12.5V5.5Q2.5 3.5 4.5 3.5ZM7.5 7V11L11 9Z" />,
  18,
  1.6,
);
export const CalendarIcon = createStrokeIcon(<path d="M2.5 3.5H15.5V15.5H2.5ZM2.5 7.5H15.5M6 2V5M12 2V5" />, 18, 1.6);
export const PersonIcon = createStrokeIcon(
  <>
    <circle cx="9" cy="6" r="3" />
    <path d="M3 15C3.8 11.8 6 10.5 9 10.5S14.2 11.8 15 15" />
  </>,
  18,
  1.6,
);
export const BellIcon = createStrokeIcon(
  <path d="M4.5 12.5V8a4.5 4.5 0 0 1 9 0v4.5L15 14H3ZM7.3 15.5a1.8 1.8 0 0 0 3.4 0" />,
  18,
  1.5,
);
export const ShieldIcon = createStrokeIcon(
  <path d="M16 3 L28 8.5 V16.5 C28 22.5 22.8 27.3 16 29 C9.2 27.3 4 22.5 4 16.5 V8.5 Z M16 9.5 V23 M11 14.5 H21" />,
  32,
  2,
);

export const PlayIcon: FC<IconProps> = ({ size = 14 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M4 2.5L11 7L4 11.5Z" />
    </svg>
  );
};
