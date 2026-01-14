import Container from "./Container";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        {/* BIG LOGO */}
        <img
          src={logo}
          alt="London Scaffolding Company"
          className="h-[70px] w-auto object-contain"
          loading="eager"
        />

        {/* CTA BUTTON */}
        <a
          href="#quote-form"
          className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white
                     transition hover:bg-slate-800"
        >
          Get a quote
        </a>
      </Container>
    </header>
  );
}
