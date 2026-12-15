import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Notice } from "@/components/notice";

describe("Notice", () => {
  it("renders the title and description in an alert", () => {
    const html = renderToStaticMarkup(
      <Notice title="Heads up">Workflows pause at midnight.</Notice>,
    );

    expect(html).toContain('role="alert"');
    expect(html).toContain("Heads up");
    expect(html).toContain("Workflows pause at midnight.");
  });

  it("omits the description when there are no children", () => {
    const html = renderToStaticMarkup(<Notice title="Saved" />);

    expect(html).not.toContain('data-slot="alert-description"');
  });
});
