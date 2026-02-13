interface PassageViewProps {
  passage: string;
  passageType: string;
  isCloze?: boolean;
}

const TYPE_LABELS: Record<string, string> = {
  narrative: "Narrative",
  dialogue: "Dialogue",
  advertisement: "Advertisement",
  news: "News Article",
  poem: "Poem",
  chart: "Chart / Graph",
  cloze: "Cloze Passage",
  letter: "Letter / Email",
  guide: "Guide / Notice",
  essay: "Essay / Opinion",
};

export function PassageView({ passage, passageType, isCloze }: PassageViewProps) {
  if (!passage.trim()) {
    return null;
  }

  // Process passage text for display
  const displayText = passage
    // Highlight cloze blanks: numbered blanks like __40__, ___40___, spaces around numbers
    .replace(
      /_{2,}\s*(\d+)\s*_{2,}/g,
      '<span class="inline-block px-2 py-0.5 mx-1 bg-yellow-100 border-b-2 border-yellow-400 font-mono text-sm">___$1___</span>'
    )
    // Also handle blanks without underscores (just spaces around number in passage)
    .replace(
      /\s{3,}(\d+)\s{3,}/g,
      ' <span class="inline-block px-2 py-0.5 mx-1 bg-yellow-100 border-b-2 border-yellow-400 font-mono text-sm">___$1___</span> '
    )
    // Convert arrows
    .replace(/→/g, " → ");

  return (
    <div className="mb-6">
      <div className="inline-block px-2 py-0.5 mb-2 text-xs font-medium rounded bg-gray-100 text-gray-600 uppercase tracking-wide">
        {TYPE_LABELS[passageType] || passageType}
        {isCloze && passageType !== "cloze" ? " (Cloze)" : ""}
      </div>
      <div
        className="prose prose-sm max-w-none bg-white border border-gray-200 rounded-lg p-4 leading-relaxed whitespace-pre-wrap"
        dangerouslySetInnerHTML={{ __html: displayText }}
      />
    </div>
  );
}
