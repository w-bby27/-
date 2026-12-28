export function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="border-b border-line last:border-b-0">
      <summary className="min-h-12 px-4 py-3 text-lg font-medium hover:text-law">{question}</summary>
      <p className="max-w-[65ch] px-4 pb-4 text-muted">{answer}</p>
    </details>
  );
}
