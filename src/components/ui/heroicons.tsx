import type { ComponentProps } from "react";

type IconProps = ComponentProps<"svg">;

// Paths from Heroicons 24px solid and outline (MIT).
export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </OutlineIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </OutlineIcon>
  );
}

export function ArrowPathIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
    </OutlineIcon>
  );
}

export function MagnifyingGlassIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="m21 21-5.197-5.197m0 0a7.5 7.5 0 1 0-10.607-10.607 7.5 7.5 0 0 0 10.607 10.607Z" />
    </OutlineIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </OutlineIcon>
  );
}

export function XMarkIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M6 18 18 6M6 6l12 12" />
    </OutlineIcon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <OutlineIcon strokeWidth="2.5" {...props}>
      <path d="m4.5 12.75 6 6 9-13.5" />
    </OutlineIcon>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425L6.67 14.48l-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" />
    </svg>
  );
}

export function EyeIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
      <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </OutlineIcon>
  );
}

export function EyeSlashIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
    </OutlineIcon>
  );
}

export function SpeakerWaveIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354a9.01 9.01 0 0 1 0-4.792C2.806 8.757 3.63 8.25 4.51 8.25h2.24Z" />
    </OutlineIcon>
  );
}

export function SpeakerXMarkIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M17.25 9.75l4.5 4.5m0-4.5-4.5 4.5M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354a9.01 9.01 0 0 1 0-4.792C2.806 8.757 3.63 8.25 4.51 8.25h2.24Z" />
    </OutlineIcon>
  );
}

export function EnvelopeIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </OutlineIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </OutlineIcon>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M15.75 19.5 8.25 12l7.5-7.5" />
    </OutlineIcon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </OutlineIcon>
  );
}

export function AtSymbolIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25" />
    </OutlineIcon>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
    </OutlineIcon>
  );
}

export function DocumentDuplicateIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
    </OutlineIcon>
  );
}

export function SignalIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M9.348 14.652a3.75 3.75 0 0 1 0-5.304m5.304 0a3.75 3.75 0 0 1 0 5.304m-7.425 2.121a6.75 6.75 0 0 1 0-9.546m9.546 0a6.75 6.75 0 0 1 0 9.546M5.106 18.894c-3.808-3.807-3.808-9.98 0-13.788m13.788 0c3.808 3.807 3.808 9.98 0 13.788M12 12h.008v.008H12V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </OutlineIcon>
  );
}

function OutlineIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export function ComputerDesktopIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M9 17.25v1.5m6-1.5v1.5m-7.5 1.5h9M3 14.25h18M3.75 3.75h16.5c.414 0 .75.336.75.75v12c0 .414-.336.75-.75.75H3.75A.75.75 0 0 1 3 16.5v-12c0-.414.336-.75.75-.75Z" />
    </OutlineIcon>
  );
}

export function DevicePhoneMobileIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M10.5 19.5h3M8.25 2.25h7.5A2.25 2.25 0 0 1 18 4.5v15a2.25 2.25 0 0 1-2.25 2.25h-7.5A2.25 2.25 0 0 1 6 19.5v-15a2.25 2.25 0 0 1 2.25-2.25Z" />
    </OutlineIcon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M6.75 3v3m10.5-3v3M3.75 9h16.5m-15 12h13.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H5.25A1.5 1.5 0 0 0 3.75 6v13.5a1.5 1.5 0 0 0 1.5 1.5Z" />
    </OutlineIcon>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
    </OutlineIcon>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <OutlineIcon {...props}>
      <path d="M5.25 5.653c0-.856.917-1.398 1.667-.985l11.54 6.347a1.125 1.125 0 0 1 0 1.97L6.917 19.332a1.125 1.125 0 0 1-1.667-.985V5.653Z" />
    </OutlineIcon>
  );
}
