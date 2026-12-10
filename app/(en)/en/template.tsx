/** Re-mounted on every navigation, giving a subtle page fade-in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
