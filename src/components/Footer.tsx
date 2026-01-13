import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600">
            <p className="font-semibold text-slate-900">London Scaffolding Company</p>
            <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
          <p className="text-xs text-slate-500">
            londonscaffoldingcompany.co.uk
          </p>
        </div>
      </Container>
    </footer>
  );
}
