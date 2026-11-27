import { LogoMark } from "@/components/logo/LogoMark";
import { ButtonLink, Container } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-28">
      <Container className="text-center">
        <LogoMark className="mx-auto h-20 w-20 motion-safe:animate-[spin_12s_linear_infinite]" />
        <h1 className="mt-8 font-display text-5xl font-bold">Page not found.</h1>
        <p className="mt-4 text-mist">This step is not part of the workflow.</p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
