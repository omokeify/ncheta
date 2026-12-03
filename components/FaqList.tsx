const FAQS = [
  ["How much will a book cost?", "It depends on your book: how many photos and pages it has, its size, soft or hardcover, the number of copies and where we deliver it. You’ll see one total, in naira, before you pay."],
  ["Where do you deliver?", "We start in Enugu and Lagos, then the rest of Nigeria. Delivery times show at checkout."],
  ["Are my photos private?", "Yes. Your library is private. A book’s QR code shows only its cover until you log in."],
  ["Can I order more copies later?", "Any time. Your design stays saved, so a reprint takes one tap."],
];

/** Homepage questions; each opens and closes on its own. */
export function FaqList() {
  return (
    <div className="faqs">
      {FAQS.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
