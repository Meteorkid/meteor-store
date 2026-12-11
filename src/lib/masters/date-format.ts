/**
 * 硕士/博士日期格式化器缓存。
 *
 * `Intl.DateTimeFormat` 的构造成本很高，且持有 ICU 数据。目录页一屏会为
 * 每条轮次反复计算开放状态、排序和截止标签；如果每次都 new 一个，
 * 单次请求就能创建上千个实例，堆内存会按请求累积到 GB 级。
 * 时区与语言组合有限，这里按 key 复用。
 */
const formatterCache = new Map<string, Intl.DateTimeFormat>();

export function formatDateInTimeZone(date: Date, timeZone: string): string {
  const key = `en-CA|${timeZone}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    formatterCache.set(key, formatter);
  }
  return formatter.format(date);
}

export function getDeadlineFormatter(locale: 'zh' | 'en', timeZone: string): Intl.DateTimeFormat {
  const language = locale === 'zh' ? 'zh-CN' : 'en-GB';
  const key = `${language}|${timeZone}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(language, {
      timeZone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    formatterCache.set(key, formatter);
  }
  return formatter;
}
