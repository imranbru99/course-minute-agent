"use client";

import { useActionState } from "react";
import { saveAccount, saveProfile } from "@/server/account-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import type { FormState } from "@/lib/types";

const initial: FormState = { error: "" };

function Pending({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button className="btn btn-copper" type="submit" disabled={pending}>
      {pending ? "Saving…" : label}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form action={action} className="panel">
      <input type="hidden" name="next" value={next} />
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Sign in" />
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form action={action} className="panel">
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <Pending pending={pending} label="Open a ledger" />
    </form>
  );
}

export function ContactForm({ name, email }: { name?: string; email?: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form action={action} className="panel">
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label className="field">
        <span>Subject</span>
        <input name="subject" required minLength={3} />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required minLength={12} />
      </label>
      <Pending pending={pending} label="Send message" />
    </form>
  );
}

export function ProfileForm({ name, phone, address }: { name: string; phone: string; address: string }) {
  const [state, action, pending] = useActionState(saveProfile, initial);
  return (
    <form action={action} className="panel">
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={phone} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={address} />
      </label>
      <Pending pending={pending} label="Save profile" />
    </form>
  );
}

export function AccountForm({ notifyOnFiling }: { notifyOnFiling: boolean }) {
  const [state, action, pending] = useActionState(saveAccount, initial);
  return (
    <form action={action} className="panel">
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="check">
        <input type="checkbox" name="notifyOnFiling" defaultChecked={notifyOnFiling} />
        <span>Leave a notice when COURSE_PCT writes a new sentence</span>
      </label>
      <label className="field">
        <span>Current password</span>
        <input name="current" type="password" autoComplete="current-password" />
      </label>
      <label className="field">
        <span>New password</span>
        <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} />
      </label>
      <p className="muted small">Leave the password fields empty to keep the current password.</p>
      <Pending pending={pending} label="Save account" />
    </form>
  );
}

type RoleOption = { id: string; name: string };
type UserSeed = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  roleId: string;
  active: boolean;
  notifyOnFiling: boolean;
};

export function UserForm({ user, roles, actorIsAdmin }: { user?: UserSeed; roles: RoleOption[]; actorIsAdmin: boolean }) {
  const [state, action, pending] = useActionState(saveUser, initial);
  return (
    <form action={action} className="panel">
      {user?.id ? <input type="hidden" name="id" value={user.id} /> : null}
      {state.error ? <p className="error">{state.error}</p> : null}
      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" defaultValue={user?.name} required minLength={2} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" defaultValue={user?.email} required />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" defaultValue={user?.phone} />
        </label>
        <label className="field">
          <span>Address</span>
          <input name="address" defaultValue={user?.address} />
        </label>
      </div>
      {actorIsAdmin ? (
        <label className="field">
          <span>Role</span>
          <select name="roleId" defaultValue={user?.roleId || roles.find((role) => role.name === "USER")?.id}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="muted">Staff cannot edit roles. A new account is created as USER. A crafted role field is refused.</p>
      )}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user?.active ?? true} />
        <span>Active</span>
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnFiling" defaultChecked={user?.notifyOnFiling ?? true} />
        <span>Notices when a sentence is filed</span>
      </label>
      <label className="field">
        <span>{user ? "Replacement password" : "Password"}</span>
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <Pending pending={pending} label={user ? "Save account" : "Create account"} />
    </form>
  );
}

export function BlogForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form action={action} className="panel">
      {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="field">
        <span>Title</span>
        <input name="title" defaultValue={post?.title} required minLength={4} />
      </label>
      <label className="field">
        <span>Slug</span>
        <input name="slug" defaultValue={post?.slug} placeholder="leave blank to build one from the title" />
      </label>
      <label className="field">
        <span>Excerpt</span>
        <textarea name="excerpt" defaultValue={post?.excerpt} required minLength={12} />
      </label>
      <label className="field">
        <span>Body</span>
        <textarea name="content" defaultValue={post?.content} required minLength={40} style={{ minHeight: "16rem" }} />
      </label>
      <label className="field">
        <span>Author name</span>
        <input name="authorName" defaultValue={post?.authorName} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} />
        <span>Published</span>
      </label>
      <Pending pending={pending} label="Save post" />
    </form>
  );
}
