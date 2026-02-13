"use client";

import { useActionState } from "react";
import { loginAction } from "~/app/actions";

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, null);

  return (
    <div className="flex-grow place-items-center bg-gray-100 mt-0">
      <form action={formAction} className="login">
        <input
          type="text"
          name="handle"
          placeholder="your-handle.bsky.social"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="App password"
          required
        />
        <button type="submit">Sign in with Bluesky</button>
        {state?.error && (
          <p className="text-red-600 text-sm mt-2">{state.error}</p>
        )}
      </form>
    </div>
  );
}
