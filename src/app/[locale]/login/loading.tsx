/** 登录页同样不继承站点骨架；电视登录尤其不能先闪出 Meteor Store Header。 */
export default function LoginLoading() {
  return <div className="min-h-screen bg-black" aria-hidden="true" />;
}
