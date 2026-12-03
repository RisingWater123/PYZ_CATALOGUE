"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { signIn, type LoginState } from "@/app/(admin-auth)/admin/login/actions";

const initialState: LoginState = { error: null };

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={disabled || pending}>
      {pending ? "Signing in…" : "Sign in"}
    </Button>
  );
}

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [state, formAction] = useActionState(signIn, initialState);

  return (
    <form action={formAction}>
      <label className="field-label" htmlFor="email">
        Email address
      </label>
      <input
        id="email"
        className="field-input"
        name="email"
        type="email"
        autoComplete="username"
        required
        maxLength={254}
        disabled={!configured}
      />
      <label className="field-label" htmlFor="password">
        Password
      </label>
      <input
        id="password"
        className="field-input"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        maxLength={1024}
        disabled={!configured}
      />
      {state.error ? (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <SubmitButton disabled={!configured} />
    </form>
  );
}
