// Turns **phrase** in lib/content.ts into a highlight.
export default function Rich({ children }: { children: string }) {
  return children.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="hl">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
