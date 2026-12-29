import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
const state = vi.hoisted(() => ({ user: { id: 'buyer', email: 'buyer@example.test', emailVerified: true } as {id:string;email:string;emailVerified:boolean}|null }));
vi.mock('next-intl', () => ({ useLocale: () => 'zh', useTranslations: () => (key: string) => key }));
vi.mock('../AuthProvider', () => ({ useAuth: () => ({ user: state.user, loading: false }) }));
vi.mock('../EasterEggs', () => ({ showToast: vi.fn() }));
vi.mock('next/image', () => ({ default: () => null }));
import PaymentModal from '../PaymentModal';
const render = (productId = 'xnook', planId = 'pro') => renderToStaticMarkup(<PaymentModal isOpen onClose={() => {}} productId={productId} productName="XNook" planId={planId} planName="永久" price={9} basePrice={9} />);
beforeEach(() => { state.user = { id: 'buyer', email: 'buyer@example.test', emailVerified: true }; });
describe('购买邮箱与已验证身份一致', () => {
  it('软件订单预填并锁定账户邮箱', () => {
    expect(render()).toMatch(/<input[^>]*readOnly=""[^>]*value="buyer@example.test"/i);
    expect(render()).toContain('accountEmailHint');
  });
  it('匿名/换号后的非买断软件付款保持不可提交并解释验证要求', () => {
    state.user = null;
    expect(render()).toContain('verifiedAccountRequired');
    expect(render()).toMatch(/<button[^>]*disabled=""/);
  });
  it('游客购买永久买断可直填邮箱并提示找回与解绑说明', () => {
    state.user = null;
    const html = render('xisland', 'lifetime');
    expect(html).not.toMatch(/<input[^>]*readOnly=""/i);
    expect(html).toContain('guestLifetimeHint');
    expect(html).not.toContain('verifiedAccountRequired');
  });
  it('已验证账号购买永久买断仍预填并锁定本人邮箱', () => {
    const html = render('xisland', 'lifetime');
    expect(html).toMatch(/<input[^>]*readOnly=""[^>]*value="buyer@example.test"/i);
    expect(html).toContain('accountEmailHint');
  });
  it('全部软件产品非买断订单都锁定账户邮箱', () => {
    expect(render('omnicrawl')).toMatch(/<input[^>]*readOnly=""/i);
  });
});
