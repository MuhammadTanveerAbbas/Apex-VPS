import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowRight, Server, Zap } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

      <div className="relative z-10 max-w-3xl px-4 text-center">
        <div className="mb-8 inline-flex items-center justify-center rounded-2xl border bg-muted/40 p-6">
          <Server className="size-12 text-primary" strokeWidth={2} />
        </div>

        <h1 className="mb-6 font-headline text-7xl font-semibold leading-none tracking-tight text-primary md:text-9xl">
          404
        </h1>

        <h2 className="mb-6 text-3xl font-bold text-foreground md:text-5xl">
          Server connection lost
        </h2>

        <p className="mx-auto mb-4 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          The page you are looking for is offline or does not exist.
        </p>
        <p className="mx-auto mb-12 max-w-lg text-base text-muted-foreground/80 md:text-lg">
          Our infrastructure is still running. Let us reconnect you to the right
          destination.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="group">
            <Link href="/">
              <Home className="mr-2 size-5" />
              Return home
              <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/pricing">
              <Zap className="mr-2 size-5" />
              View hosting plans
            </Link>
          </Button>
        </div>

        <div className="mt-12 font-mono text-sm text-muted-foreground/60">
          ERROR_CODE: HTTP_404_NOT_FOUND
        </div>
      </div>
    </div>
  );
}
