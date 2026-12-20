import { Spinner } from "@chris/ui";

export default function ProtectedLoading() {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center">
      <Spinner className="size-12 text-primary" />
    </div>
  );
}
