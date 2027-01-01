import { LoaderCircle } from "lucide-react";

function PageLoader() {
  return (
    <div role="status" className="flex min-h-64 items-center justify-center">
      <LoaderCircle
        className="size-6 animate-spin text-muted-foreground"
        aria-hidden="true"
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default PageLoader;
