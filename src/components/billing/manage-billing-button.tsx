import { manageBilling } from "@/lib/actions/billing";
import { SubmitButton, type ButtonVariant } from "@chris/ui";

/**
 * Opens Stripe's Customer Portal (card, invoices, cancellation) via the
 * manageBilling Server Action. A plain form post, so it works without
 * client JS and shows the pending state through SubmitButton.
 */
export function ManageBillingButton({
  className,
  variant = "default",
  children = "Manage billing",
}: {
  className?: string;
  variant?: ButtonVariant;
  children?: React.ReactNode;
}) {
  return (
    <form action={manageBilling}>
      <SubmitButton variant={variant} icon="credit-card" className={className}>
        {children}
      </SubmitButton>
    </form>
  );
}
