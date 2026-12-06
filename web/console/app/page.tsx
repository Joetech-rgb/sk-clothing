export default function ConsoleHome() {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4">
      <h1 className="text-2xl font-semibold">Staff console</h1>
      <p className="text-ink-muted">
        The console is built in stages. The screens you can use appear in the menu once they exist.
        Until then, the admin site is the back office.
      </p>
    </div>
  );
}
