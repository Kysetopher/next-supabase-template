import { Input, PasswordInput, SubmitButton } from "@chris/ui";

export function CredentialsForm({
  action,
  submitLabel,
  error,
}: {
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
  error?: string;
}) {
  return (
    <form action={action} className="flex flex-col gap-3">
      <Input
        name="email"
        type="email"
        icon="mail"
        placeholder="Email"
        required
      />
      <PasswordInput
        name="password"
        placeholder="Password"
        autoComplete="current-password"
        required
      />
      {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
      <SubmitButton variant="primary">{submitLabel}</SubmitButton>
    </form>
  );
}
