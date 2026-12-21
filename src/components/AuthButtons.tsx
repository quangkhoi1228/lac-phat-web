"use client";

import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export function AuthButtons() {
  return (
    <div className="hidden items-center gap-2 sm:flex">
      <SignedOut>
        <SignInButton mode="modal">
          <button className="cursor-pointer rounded-md bg-[var(--color-accent)] px-3 py-2 text-sm font-semibold text-[var(--color-on-accent)] transition hover:brightness-110">
            Đăng nhập
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  );
}
