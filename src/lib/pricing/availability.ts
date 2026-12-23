import { isEmailDeliveryConfigured } from '@/lib/email';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { getSoftwareSigningKey } from '@/lib/software-licenses/lease';

export function canDeliverCreem(): boolean {
  // 买家确认页需要签发报价凭据，缺少签名配置时入口与提交必须同步停用。
  if (!process.env.JWT_SECRET?.trim() || !process.env.CREEM_WEBHOOK_SECRET?.trim()
      || !isSoftwareLicensingEnabled() || !isEmailDeliveryConfigured()) return false;
  try {
    getSoftwareSigningKey();
    return true;
  } catch {
    return false;
  }
}
