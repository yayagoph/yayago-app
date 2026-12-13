/** Single-task screens (yaya profile, booking, chat, onboarding): one readable column at every width. */
export default function FocusLayout({ children }: LayoutProps<"/">) {
  return <div className="frame min-h-dvh">{children}</div>;
}
