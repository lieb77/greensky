"use client";

import { useActionState } from "react";
import { loginAction } from "~/app/actions";

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, null);

  return (
    <div className="flex-grow flex items-center justify-center p-6">
      <form
        action={formAction}
        className="w-full max-w-md rounded-lg border border-gray-600 bg-gray-700/80 p-6 shadow-lg"
      >
        <input
          type="text"
          name="handle"
          placeholder="your-handle.bsky.social"
          required
          className="mb-4 block w-full rounded-md border border-gray-600 bg-gray-600 px-3 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <input
          type="password"
          name="password"
          placeholder="App password"
          required
          className="mb-4 block w-full rounded-md border border-gray-600 bg-gray-600 px-3 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-700"
        >
          Sign in with Bluesky
        </button>
        {state?.error && (
          <p className="mt-3 text-sm text-red-400">{state.error}</p>
        )}
      </form>
    </div>
  );
}
