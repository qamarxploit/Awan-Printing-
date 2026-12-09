import { usePageMeta } from "@/hooks/usePageMeta";
import { Button } from "@/components/Button";

export default function NotFound() {
  usePageMeta("Page Not Found | Awan Printing Press", "The page you are looking for could not be found.");
  return (
    <section className="on-dark relative flex min-h-[80vh] items-center overflow-hidden bg-navy-900 px-5 pb-20 pt-40 text-white">
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="font-display text-[8rem] font-extrabold leading-none text-gold sm:text-[11rem]">404</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">This page didn't make it to print.</h1>
        <p className="mt-4 text-lg text-white/70">The page you are looking for doesn't exist or may have moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" className="gradient-ring">
            Back to Home
          </Button>
          <Button to="/contact" variant="outlineDark" className="gradient-ring">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
