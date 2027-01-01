'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { SHOW_PRICING } from '@/lib/constants';
import { useSearchShortcut } from '@/lib/use-search-shortcut';
import { isHeaderLinkActive, type HeaderNavGroup } from '@/data/header-navigation';
import { useAuth } from '@/components/AuthProvider';
import UserMenu from '@/components/UserMenu';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import LoginCta from '@/components/LoginCta';
import NotificationBell from '@/components/NotificationBell';
import ThemeToggle from '@/components/theme/ThemeToggle';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import { SculptIcon } from './artwork-icons';
import { WorkbenchIcon, type WorkbenchIconName } from './icons';
import { GROUP_ICONS } from './workbench-data';
import { loadStudyPrefs } from './desktop-prefs';
import { STUDY_SCHEME_CHANGE_EVENT, getResolvedStudyScheme, setGlobalStudyColorScheme } from './study-scheme';
import {
  applyStudySidebarAttribute,
  buildStudyBreadcrumbs,
  getActiveStudyGroupId,
  getStudyAccountGroup,
  getStudyPrimaryGroups,
  isStudyGroupActive,
  loadStudySidebarCollapsed,
  saveStudySidebarCollapsed,
} from './study-nav-utils';
import styles from './StudyAppShell.module.css';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex="0"]';

const ACCOUNT_DRAWER_LINKS = [
  { href: '/account', key: 'account' },
  { href: '/apps', key: 'myProducts' },
  { href: '/orders', key: 'myOrders' },
  { href: '/blog/submit', key: 'writeArticle' },
  { href: '/blog/my-posts', key: 'myPosts' },
  { href: '/blog/favorites', key: 'myFavorites' },
  { href: '/account#software-licenses', key: 'activationCodes' },
  { href: '/student', key: 'studentDiscount' },
] as const;

function closeUtilityMenus(except?: EventTarget | null) {
  window.dispatchEvent(new CustomEvent('header:close-popovers', { detail: except }));
}

function SidebarCollapseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
    </svg>
  );
}

function ChevronRightIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 4 4 4-4 4" />
    </svg>
  );
}

function MusicGlyph({ size = 18 }: { size?: number }) {
  return <SculptIcon name="music" size={size} />;
}

export interface StudyAppShellProps {
  /** 首页工作台传入编辑桌面回调；内页无需传入。 */
  onCustomize?: (trigger?: HTMLElement | null) => void;
  /** 标记当前是否位于首页工作台（首页隐藏内页被动面包屑条，由自身桌面舞台呈现标题）。 */
  isHome?: boolean;
}

/**
 * Study 主题全站唯一统一桌面 OS 应用壳（Round 26）：
 * - 桌面端（>=1024px）：**全部导航与工具控件均收拢于左侧悬浮毛玻璃竖栏**（232px 展开 / 68px 紧凑图标栏），
 *   取消全站顶部横向导航栏；内页内容区顶部仅保留轻量被动面包屑条，首页与所有内页共享同一套左侧导航栏。
 * - 平板与手机（<1024px）：精简粘性顶栏 + 左侧滑出液态玻璃抽屉（焦点陷阱、Escape 关闭、滚动锁、spotlight 交接）。
 * - 菜单数据完全复用 header-navigation.ts 与 workbench-data.ts EXTRA_GROUP，杜绝两套菜单漂移。
 */
export default function StudyAppShell({ onCustomize, isHome = false }: StudyAppShellProps = {}) {
  const pathname = usePathname();
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const english = locale === 'en';
  const t = useTranslations('Header');
  const { user, logout } = useAuth();
  const searchShortcut = useSearchShortcut();

  const primaryGroups = useMemo(() => getStudyPrimaryGroups(SHOW_PRICING), []);
  const accountGroup = useMemo(() => getStudyAccountGroup(), []);
  const activeGroupId = useMemo(() => getActiveStudyGroupId(pathname, primaryGroups), [pathname, primaryGroups]);
  const breadcrumbs = useMemo(() => buildStudyBreadcrumbs(pathname, locale, SHOW_PRICING), [pathname, locale]);

  const [collapsed, setCollapsed] = useState(false);
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    activeGroupId ? { [activeGroupId]: true } : {},
  );

  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const routeKey = `${locale}:${pathname}`;
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    setDrawerOpen(false);
    if (activeGroupId && activeGroupId !== 'home' && activeGroupId !== 'music' && activeGroupId !== 'admin') {
      setExpandedGroups(prev => (prev[activeGroupId] ? prev : { ...prev, [activeGroupId]: true }));
    }
  }

  useEffect(() => {
    const syncInitial = () => {
      const nextCollapsed = loadStudySidebarCollapsed();
      setCollapsed(nextCollapsed);
      applyStudySidebarAttribute(nextCollapsed);
      setScheme(getResolvedStudyScheme());
    };
    const timer = window.setTimeout(syncInitial, 0);
    const onSchemeChange = () => {
      const prefs = loadStudyPrefs();
      const prefersDark = Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
      setScheme(prefs.colorScheme === 'system' ? (prefersDark ? 'dark' : 'light') : prefs.colorScheme);
    };
    window.addEventListener(STUDY_SCHEME_CHANGE_EVENT, onSchemeChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(STUDY_SCHEME_CHANGE_EVENT, onSchemeChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = useCallback((restoreFocus = false) => {
    setDrawerOpen(false);
    if (restoreFocus) menuBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const onSearch = () => {
      flushSync(() => {
        setDrawerOpen(false);
        closeUtilityMenus();
      });
    };
    window.addEventListener('spotlight:open', onSearch);
    return () => window.removeEventListener('spotlight:open', onSearch);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (media.matches) setDrawerOpen(false);
      closeUtilityMenus();
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => {
      drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer(true);
        return;
      }
      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        .filter(el => el.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [drawerOpen, closeDrawer]);

  const toggleCollapsed = () => {
    setCollapsed(prev => {
      const next = !prev;
      saveStudySidebarCollapsed(next);
      applyStudySidebarAttribute(next);
      return next;
    });
  };

  const toggleScheme = () => {
    const next = scheme === 'dark' ? 'light' : 'dark';
    setScheme(next);
    setGlobalStudyColorScheme(next);
  };

  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent('spotlight:open'));
  };

  const renderGroup = (group: HeaderNavGroup, compact: boolean, inDrawer: boolean) => {
    const active = isStudyGroupActive(group, pathname);
    const overviewActive = isHeaderLinkActive(group.overview.href, pathname);
    const expanded = Boolean(expandedGroups[group.id]);
    const iconName: WorkbenchIconName = GROUP_ICONS[group.id] ?? 'layers';
    const subId = inDrawer ? `study-drawer-group-${group.id}` : `study-sidebar-group-${group.id}`;

    const sections = group.id === 'account'
      ? group.sections.map(section => ({
          ...section,
          links: section.links.filter(link => link.id !== 'login' && link.id !== 'register'),
        })).filter(section => section.links.length > 0)
      : group.sections;

    return (
      <div key={`${inDrawer ? 'd' : 's'}-${group.id}`}>
        <div className={`${styles.navItemRow} ${active ? styles.navItemRowActive : ''}`}>
          <Link
            href={group.overview.href}
            className={`${styles.navPrimaryLink} ${active ? styles.navPrimaryLinkActive : ''}`}
            aria-current={overviewActive ? 'page' : undefined}
            title={compact ? group.label[locale] : undefined}
            aria-label={compact ? group.label[locale] : undefined}
            onClick={() => { if (inDrawer) closeDrawer(); }}
          >
            <span className={styles.navIcon}><SculptIcon name={iconName} size={17} /></span>
            {!compact && <span className={styles.navLabel}>{group.label[locale]}</span>}
          </Link>
          {!compact && (
            <button
              type="button"
              className={`${styles.expandBtn} ${expanded ? styles.expandBtnOpen : ''}`}
              aria-expanded={expanded}
              aria-controls={subId}
              aria-label={english ? `${group.label.en} submenu` : `${group.label.zh}子菜单`}
              onClick={() => toggleGroup(group.id)}
            >
              <ChevronRightIcon size={14} />
            </button>
          )}
        </div>
        {!compact && expanded && (
          <div id={subId} className={styles.subTree}>
            {sections.map(section => (
              <div key={section.id}>
                <p className={styles.subSectionLabel}>{section.label[locale]}</p>
                <ul className={styles.subList}>
                  {section.links.map(link => {
                    const linkActive = isHeaderLinkActive(link.href, pathname);
                    return (
                      <li key={link.id}>
                        <Link
                          href={link.href}
                          className={`${styles.subLink} ${linkActive ? styles.subLinkActive : ''}`}
                          aria-current={linkActive ? 'page' : undefined}
                          onClick={() => { if (inDrawer) closeDrawer(); }}
                        >
                          <span>{link.label[locale]}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderNavBody = (compact: boolean, inDrawer: boolean) => {
    const homeActive = pathname === '/';
    const musicActive = pathname === '/music' || pathname.startsWith('/music/');
    const adminActive = pathname === '/admin' || pathname.startsWith('/admin/');
    const tvActive = pathname === '/tv' || pathname.startsWith('/tv/');

    return (
      <>
        <div className={`${styles.navItemRow} ${homeActive ? styles.navItemRowActive : ''}`}>
          <Link
            href="/"
            className={`${styles.navPrimaryLink} ${homeActive ? styles.navPrimaryLinkActive : ''}`}
            aria-current={homeActive ? 'page' : undefined}
            title={compact ? (english ? 'Desktop Home' : '桌面工作台') : undefined}
            aria-label={compact ? (english ? 'Desktop Home' : '桌面工作台') : undefined}
            onClick={() => { if (inDrawer) closeDrawer(); }}
          >
            <span className={styles.navIcon}><SculptIcon name="grid" size={17} /></span>
            {!compact && <span className={styles.navLabel}>{english ? 'Desktop Home' : '桌面工作台'}</span>}
          </Link>
        </div>

        <div className={styles.navDivider} role="separator" />
        {!compact && <p className={styles.navSectionLabel}>{english ? 'Navigation' : '全站导航'}</p>}

        {primaryGroups.map(group => renderGroup(group, compact, inDrawer))}

        <div className={`${styles.navItemRow} ${musicActive ? styles.navItemRowActive : ''}`}>
          <Link
            href="/music"
            className={`${styles.navPrimaryLink} ${musicActive ? styles.navPrimaryLinkActive : ''}`}
            aria-current={pathname === '/music' ? 'page' : undefined}
            title={compact ? (english ? 'Music' : '音乐') : undefined}
            aria-label={compact ? (english ? 'Music' : '音乐') : undefined}
            onClick={() => { if (inDrawer) closeDrawer(); }}
          >
            <span className={styles.navIcon}><MusicGlyph size={17} /></span>
            {!compact && <span className={styles.navLabel}>{english ? 'Music' : '音乐'}</span>}
          </Link>
        </div>

        <div className={styles.navDivider} role="separator" />
        {!compact && <p className={styles.navSectionLabel}>{english ? 'Personal' : '个人与更多'}</p>}

        {renderGroup(accountGroup, compact, inDrawer)}

        {user?.canAccessTv && (
          <div className={`${styles.navItemRow} ${tvActive ? styles.navItemRowActive : ''}`}>
            <a
              href={`/${locale}/tv`}
              className={`${styles.navPrimaryLink} ${tvActive ? styles.navPrimaryLinkActive : ''}`}
              title={compact ? 'Meteor TV' : undefined}
              aria-label={compact ? 'Meteor TV' : undefined}
              onClick={() => { if (inDrawer) closeDrawer(); }}
            >
              <span className={styles.navIcon}><SculptIcon name="tv" size={17} /></span>
              {!compact && <span className={styles.navLabel}>Meteor TV</span>}
            </a>
          </div>
        )}

        {user?.isAdmin && (
          <div className={`${styles.navItemRow} ${adminActive ? styles.navItemRowActive : ''}`}>
            <Link
              href="/admin"
              className={`${styles.navPrimaryLink} ${adminActive ? styles.navPrimaryLinkActive : ''}`}
              aria-current={pathname === '/admin' ? 'page' : undefined}
              title={compact ? t('adminDashboard') : undefined}
              aria-label={compact ? t('adminDashboard') : undefined}
              onClick={() => { if (inDrawer) closeDrawer(); }}
            >
              <span className={styles.navIcon}><SculptIcon name="shield" size={17} /></span>
              {!compact && <span className={styles.navLabel}>{t('adminDashboard')}</span>}
            </Link>
          </div>
        )}
      </>
    );
  };

  return (
    <div className={styles.shellVars} data-study-shell="true">
      {/* 桌面端（>=1024px）唯一统一左侧悬浮毛玻璃竖向导航栏：涵盖导航、搜索、通知、语言、明暗、主题、编辑桌面与账户 */}
      <aside
        data-study-sidebar-el="true"
        data-collapsed={collapsed ? 'true' : undefined}
        className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}
        aria-label={english ? 'Site navigation sidebar' : '工作台侧边导航'}
      >
        <div className={styles.sidebarHeader}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`Meteor Store · ${t('home')}`}
            title={collapsed ? 'Meteor Store' : undefined}
          >
            <span className={styles.brandMark}><SculptIcon name="cap" size={16} /></span>
            {!collapsed && (
              <span className={styles.brandCopy}>
                <strong>Meteor Store</strong>
                <small>{english ? 'Study OS' : '学习桌面'}</small>
              </span>
            )}
          </Link>
          <button
            type="button"
            className={styles.collapseBtn}
            onClick={toggleCollapsed}
            aria-expanded={!collapsed}
            aria-label={collapsed ? (english ? 'Expand sidebar' : '展开侧边栏') : (english ? 'Collapse sidebar' : '收起侧边栏')}
            title={collapsed ? (english ? 'Expand sidebar' : '展开侧边栏') : (english ? 'Collapse sidebar' : '收起侧边栏')}
          >
            <SidebarCollapseIcon size={16} />
          </button>
        </div>

        {/* 搜索框直接收拢进左侧竖栏 */}
        <div className={styles.sidebarSearchWrap}>
          <button
            type="button"
            className={styles.sidebarSearch}
            onClick={openSearch}
            data-spotlight-trigger
            aria-label={t('search')}
            aria-keyshortcuts="Meta+K Control+K"
            title={`${t('search')} · ${searchShortcut}`}
          >
            <WorkbenchIcon name="search" size={14} />
            {!collapsed && (
              <>
                <span className={styles.sidebarSearchLabel}>{t('search')}</span>
                <kbd className={styles.kbd} aria-hidden="true">{searchShortcut}</kbd>
              </>
            )}
          </button>
        </div>

        <nav className={styles.sidebarNav} aria-label={english ? 'Primary navigation' : '主导航'}>
          {renderNavBody(collapsed, false)}
        </nav>

        {/* 底部统一工具坞：通知 / 语言 / 明暗 / 主题 / 编辑桌面 / 账户（所有浮层向右弹出，绝不遮挡裁切） */}
        <div
          className={styles.sidebarFooter}
          onPointerDownCapture={event => closeUtilityMenus(event.target)}
          onFocusCapture={event => closeUtilityMenus(event.target)}
        >
          <div className={`${styles.sidebarToolRow} ${collapsed ? styles.sidebarToolRowCollapsed : ''}`}>
            <div className={styles.toolCell}>
              <NotificationBell popoverPlacement="right" />
            </div>

            <div className={styles.toolCell}>
              <LanguageSwitcher />
            </div>

            <button
              type="button"
              className={styles.sidebarToolBtn}
              onClick={toggleScheme}
              aria-label={scheme === 'dark' ? (english ? 'Switch to light mode' : '切换到浅色模式') : (english ? 'Switch to dark mode' : '切换到深色模式')}
              title={scheme === 'dark' ? (english ? 'Light mode' : '浅色模式') : (english ? 'Dark mode' : '深色模式')}
            >
              <WorkbenchIcon name={scheme === 'dark' ? 'sun' : 'moon'} size={15} />
            </button>

            <div className={styles.toolCell}>
              <ThemeToggle className={styles.sidebarToolBtn} popoverPlacement="right" />
            </div>

            {onCustomize && (
              <button
                type="button"
                className={styles.sidebarToolBtn}
                onClick={event => onCustomize(event.currentTarget)}
                aria-label={english ? 'Customize desktop' : '编辑桌面与自定义设置'}
                title={english ? 'Customize desktop' : '编辑桌面'}
              >
                <WorkbenchIcon name="sliders" size={15} />
              </button>
            )}
          </div>

          <div className={styles.sidebarAccount}>
            <UserMenu variant="card" popoverPlacement="right" compact={collapsed} />
          </div>
        </div>
      </aside>

      {/* 桌面内页轻量被动面包屑条（不含导航/搜索/账户按钮，仅指示当前桌面路径） */}
      {!isHome && (
        <div className={styles.desktopCrumbBar} data-study-crumb-bar="true">
          <div className={styles.desktopCrumbInner}>
            <div className={styles.windowDots} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <nav className={styles.breadcrumbs} aria-label={english ? 'Breadcrumb' : '当前位置'}>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <span key={`${crumb.label}-${index}`} className="inline-flex min-w-0 items-center gap-1.5">
                    {index > 0 && <span className={styles.crumbSep} aria-hidden="true">/</span>}
                    {crumb.href && !isLast ? (
                      <Link href={crumb.href} className={styles.crumbLink}>{crumb.label}</Link>
                    ) : (
                      <span className={styles.crumbCurrent} aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* 移动端与平板端（<1024px）精简粘性顶栏，点击菜单滑出同源左侧竖栏抽屉 */}
      <header
        data-site-header
        data-study-mobilebar="true"
        className={`${styles.mobilebar} ${scrolled ? styles.mobilebarScrolled : ''}`}
      >
        <div className={styles.mobilebarInner}>
          <div className={styles.mobilebarLeft}>
            <button
              ref={menuBtnRef}
              type="button"
              className={styles.mobileMenuBtn}
              aria-label={drawerOpen ? t('closeMenu') : t('openMenu')}
              aria-expanded={drawerOpen}
              aria-controls="study-mobile-drawer"
              onClick={() => {
                closeUtilityMenus();
                setDrawerOpen(open => !open);
              }}
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                {drawerOpen ? <path d="m5 5 10 10M5 15 15 5" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
              </svg>
            </button>

            <Link
              href="/"
              className={styles.mobileBrand}
              data-meteor-logo
              aria-label={`Meteor Store · ${t('home')}`}
            >
              <span className={styles.brandMark}><SculptIcon name="cap" size={15} /></span>
              <span>Meteor Store</span>
            </Link>
          </div>

          <div
            className={styles.mobilebarRight}
            onPointerDownCapture={event => closeUtilityMenus(event.target)}
            onFocusCapture={event => closeUtilityMenus(event.target)}
          >
            <button
              type="button"
              className={styles.mobileSearchBtn}
              onClick={openSearch}
              aria-label={t('search')}
              title={`${t('search')} · ${searchShortcut}`}
            >
              <WorkbenchIcon name="search" size={15} />
            </button>

            <NotificationBell popoverPlacement="bottom" />

            {user?.isAdmin && (
              <Link href="/admin" className={styles.mobileAdminBtn} aria-label={t('adminDashboard')}>
                {english ? 'Admin' : '管理'}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 平板与移动端滑出式液态玻璃导航抽屉 */}
      {drawerOpen && (
        <>
          <div className={styles.drawerBackdrop} onClick={() => closeDrawer(true)} aria-hidden="true" />
          <div
            ref={drawerRef}
            id="study-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={english ? 'Navigation menu' : '导航菜单'}
            className={styles.drawer}
          >
            <div className={styles.drawerHeader}>
              <Link href="/" className={styles.brand} onClick={() => closeDrawer()}>
                <span className={styles.brandMark}><SculptIcon name="cap" size={16} /></span>
                <span className={styles.brandCopy}>
                  <strong>Meteor Store</strong>
                  <small>{english ? 'Study OS' : '学习桌面'}</small>
                </span>
              </Link>
              <button
                type="button"
                className={styles.iconBtn}
                aria-label={t('closeMenu')}
                onClick={() => closeDrawer(true)}
              >
                <WorkbenchIcon name="close" size={16} />
              </button>
            </div>

            <div className={styles.drawerScroll}>
              {user?.isAdmin && (
                <Link href="/admin" className={styles.drawerAdminLink} onClick={() => closeDrawer()}>
                  <span>{t('adminDashboard')}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}

              <nav aria-label={english ? 'Mobile navigation' : '移动端导航'}>
                {renderNavBody(false, true)}
              </nav>

              <div className={styles.drawerControls}>
                <button type="button" className={styles.drawerControlBtn} onClick={toggleScheme}>
                  <WorkbenchIcon name={scheme === 'dark' ? 'sun' : 'moon'} size={14} />
                  <span>{scheme === 'dark' ? (english ? 'Light' : '浅色模式') : (english ? 'Dark' : '深色模式')}</span>
                </button>
                <div className={styles.drawerControlLang}>
                  <LanguageSwitcher />
                </div>
                {onCustomize && (
                  <button
                    type="button"
                    className={`${styles.drawerControlBtn} ${styles.drawerControlSpan}`}
                    onClick={event => {
                      closeDrawer();
                      onCustomize(event.currentTarget);
                    }}
                  >
                    <WorkbenchIcon name="sliders" size={14} />
                    <span>{english ? 'Customize desktop' : '编辑桌面与外观'}</span>
                  </button>
                )}
              </div>

              <div className={styles.drawerThemeWrap}>
                <ThemeSwitcher compact headingId="study-drawer-theme-heading" />
              </div>

              <div className={styles.drawerAccount}>
                {user ? (
                  <>
                    <p className={styles.drawerAccountName}>{user.name || user.email || t('defaultUserName')}</p>
                    <div className={styles.drawerAccountGrid}>
                      {ACCOUNT_DRAWER_LINKS.map(link => (
                        <Link key={link.href} href={link.href} className={styles.drawerAccountLink} onClick={() => closeDrawer()}>
                          {t(link.key)}
                        </Link>
                      ))}
                    </div>
                    <button
                      type="button"
                      className={styles.drawerLogout}
                      onClick={() => {
                        logout();
                        closeDrawer();
                      }}
                    >
                      {t('logout')}
                    </button>
                  </>
                ) : (
                  <LoginCta label={t('login')} fullWidth onClick={() => closeDrawer()} />
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
