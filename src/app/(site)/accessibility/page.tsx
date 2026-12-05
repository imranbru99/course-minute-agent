import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How Course Minute handles contrast, keyboard use, and the copper minute bar.",
};

export default function AccessibilityPage() {
  return (
    <article className="prose">
      <p className="kicker">Access</p>
      <h1>Graphite, copper, and a keyboard.</h1>
      <p>
        The sticky bar is graphite with a copper edge in both themes. Light paper is the other theme. The toggle is in
        the bar and remembers the choice in this browser. Text sits on the paper or card colour, not on the copper
        fill, except for the short COURSE_PCT label and copper buttons, which use dark type.
      </p>
      <p>
        The minute bar is an image with a text alternative that states the logged minutes and the required minutes. The
        sentence beside it is the same fact in words. Focus outlines use copper. A skip link jumps to the main content.
        Forms have visible labels. The desk can be printed without the navigation bar.
      </p>
      <p>
        If a screen is hard to use, write through the contact form and name the page. There is no separate accessibility
        overlay.
      </p>
    </article>
  );
}
