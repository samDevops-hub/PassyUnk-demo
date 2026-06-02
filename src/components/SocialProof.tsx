import { Button } from "./Button";

export function SocialProof() {
  return (
    <section className="border-y border-white/10 bg-gradient-to-r from-brand-red-dark to-brand-red py-16">
      <div className="site-container text-center">
        <p className="font-display text-3xl leading-tight text-white sm:text-4xl">
          &ldquo;#1 AMERICAN EXPERIENCE IN LONDON&rdquo;
        </p>
        <p className="mx-auto mt-4 max-w-lg text-sm text-white/80">
          Trust stays on the page — but guests still reach booking in seconds.
        </p>
        <div className="mt-8">
          <Button href="/locations" variant="secondary" className="!border-white !text-white hover:!bg-white/10">
            Choose your location
          </Button>
        </div>
      </div>
    </section>
  );
}
