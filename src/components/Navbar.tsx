import Container from "./Container";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <div className="font-semibold tracking-tight">
          London Scaffolding Company
        </div>

        <a
          href="#quote-form"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Get a quote
        </a>
      </Container>
    </header>
  );
}
