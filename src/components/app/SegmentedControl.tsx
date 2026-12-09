'use client';

/**
 * 分段控件（iOS UISegmentedControl / Material 3 segmented button 的做法）。
 *
 * 手机上两个互斥视图的切换不该是一排小胶囊：整条等宽、可点面积 40px、
 * 选中项抬起来（浅色底 + 内高光），一眼能看出「现在在哪一档」。
 * 桌面保持内容宽度，不铺满整行。
 */
export default function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
  className = '',
}: {
  label: string;
  value: T;
  options: { value: T; label: string; buttonProps?: Record<string, string | undefined> }[];
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex rounded-xl border border-white/10 bg-white/[0.03] p-1 ${className}`}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-10 flex-1 whitespace-nowrap rounded-lg px-3 text-xs font-medium transition-colors sm:flex-none ${
              active
                ? 'bg-white/[0.13] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_3px_rgba(0,0,0,0.35)]'
                : 'text-white/55'
            }`}
            {...option.buttonProps}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
