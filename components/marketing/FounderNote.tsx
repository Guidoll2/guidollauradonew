import Image from 'next/image';

export function FounderNote({ message, avatarSrc }: { message: string; avatarSrc?: string }) {
  return (
    <div className="founder-note">
      <span className="founder-avatar" aria-hidden="true">
        {avatarSrc ? <Image src={avatarSrc} alt="" width={48} height={48} /> : 'GL'}
      </span>
      <p>{message}</p>
    </div>
  );
}
