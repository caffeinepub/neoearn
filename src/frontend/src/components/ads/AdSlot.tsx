interface AdSlotProps {
  size: '320x100' | '728x90' | '300x250';
  className?: string;
}

const sizeMap = {
  '320x100': { width: 320, height: 100 },
  '728x90': { width: 728, height: 90 },
  '300x250': { width: 300, height: 250 },
};

export default function AdSlot({ size, className = '' }: AdSlotProps) {
  const dimensions = sizeMap[size];

  return (
    <div
      className={`glass rounded-lg flex items-center justify-center text-muted-foreground text-sm ${className}`}
      style={{
        width: dimensions.width,
        height: dimensions.height,
        maxWidth: '100%',
      }}
    >
      Ad Space {size}
    </div>
  );
}
