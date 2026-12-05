import Link from "next/link";
import { logout } from "@/server/auth-actions";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionUser } from "@/lib/types";
import { isDeskRole } from "@/lib/permissions";

function Brand({ href, name }: { href: string; name: string }) {
  return (
    <Link className="brand" href={href}>
      <span className="brand-mark" aria-hidden>
        <span />
      </span>
      {name}
    </Link>
  );
}

export function SiteShell({
  children,
  company,
  supportEmail,
  user,
}: {
  children: React.ReactNode;
  company: string;
  supportEmail: string;
  user: SessionUser | null;
}) {
  return (
    <>
      <header className="minute-bar">
        <div className="minute-bar-inner">
          <Brand href="/" name={company} />
          <nav className="nav" aria-label="Public">
            <Link href="/method">Method</Link>
            <Link href="/cap">Cap</Link>
            <Link href="/roster">Roster</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
            {user ? <Link href="/desk">Desk</Link> : <Link href="/login">Sign in</Link>}
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main id="main" className="wrap">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-row">
          <div>
            <strong>{company}</strong>
            <p className="small">A course has a title and required whole minutes. Sessions add minutes. COURSE_PCT files the sentence.</p>
          </div>
          <div className="nav" aria-label="Footer">
            <Link href="/about">About</Link>
            <Link href="/features">Features</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Access</Link>
            <Link href="/boundaries">Boundaries</Link>
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export function DeskShell({ children, user }: { children: React.ReactNode; user: SessionUser }) {
  return (
    <>
      <header className="minute-bar">
        <div className="minute-bar-inner">
          <Brand href="/desk" name="Course Minute" />
          <nav className="nav" aria-label="Desk">
            <Link href="/desk">Desk</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/sessions">Sessions</Link>
            <Link href="/board">Minute bar</Link>
            <Link href="/export">CSV</Link>
            {isDeskRole(user.role) ? <Link href="/admin">Office</Link> : null}
            <ThemeToggle />
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </nav>
          <nav className="subnav" aria-label="Course views">
            <Link href="/short">Still short</Link>
            <Link href="/met">Minute met</Link>
            <Link href="/over">Past the minute</Link>
            <Link href="/week">Week</Link>
            <Link href="/calendar">Calendar</Link>
            <Link href="/guide">Guide</Link>
            <Link href="/notices">Notices</Link>
            <Link href="/profile">Profile</Link>
            <Link href="/account">Account</Link>
          </nav>
        </div>
      </header>
      <main id="main" className="wrap">
        {children}
      </main>
    </>
  );
}

export function AdminShell({ children, user }: { children: React.ReactNode; user: SessionUser }) {
  return (
    <>
      <header className="minute-bar">
        <div className="minute-bar-inner">
          <Brand href="/admin" name="Course Minute office" />
          <nav className="nav" aria-label="Office">
            <Link href="/admin">Overview</Link>
            <Link href="/admin/courses">Courses</Link>
            <Link href="/admin/filings">Filings</Link>
            <Link href="/admin/jobs">Jobs</Link>
            <Link href="/admin/users">People</Link>
            <Link href="/desk">My desk</Link>
            <ThemeToggle />
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </nav>
          <nav className="subnav" aria-label="Office sections">
            <Link href="/admin/charts">Charts</Link>
            <Link href="/admin/roles">Roles</Link>
            <Link href="/admin/permissions">Permissions</Link>
            <Link href="/admin/audit">Audit</Link>
            <Link href="/admin/blog">Journal</Link>
            <Link href="/admin/messages">Messages</Link>
            <Link href="/admin/notices">Notices</Link>
            <Link href="/admin/quotes">Quotes</Link>
            <Link href="/admin/pricing">Pricing</Link>
            <Link href="/admin/media">Media</Link>
            <Link href="/admin/settings">Settings</Link>
            <span className="small">{user.name}</span>
          </nav>
        </div>
      </header>
      <main id="main" className="wrap">
        {children}
      </main>
    </>
  );
}
