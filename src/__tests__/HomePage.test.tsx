import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";
import { siteConfig } from "@/data/portfolio";

describe("HomePage", () => {
  it("renders all CV sections cleanly", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("navigation", { name: /primary navigation/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(new RegExp(siteConfig.fullName, "i")).length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("CV Nineod").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Universitas Widyatama")).toBeInTheDocument();
    expect(
      screen.getAllByText(/Junior Web Programmer/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("link", { name: /download cv/i })
    ).toHaveAttribute("href", siteConfig.resumeUrl);
    expect(
      screen.getByRole("form", { name: /contact form/i })
    ).toBeInTheDocument();
  });
});
