import { isEmailDeliveryConfigured } from '@/lib/email';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { getSoftwareSigningKey } from '@/lib/software-licenses/lease';

export function canDeliverCreem(): boolean {
  if (!process.env.CREEM_WEBHOOK_SECRET?.trim() || !isSoftwareLicensingEnabled() || !isEmailDeliveryConfigured()) return false;
  try {
    getSoftwareSigningKey();
    return true;
  } catch {
    return false;
  }
}
