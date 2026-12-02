import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectsSection } from "@/components/ProjectsSection";
import { projects } from "@/data/portfolio";

describe("ProjectsSection", () => {
  it("renders all projects initially and filters by category", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    // Initially renders all projects
    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }

    // Filter to AI & Full-Stack
    const aiTab = screen.getByRole("tab", { name: "AI & Full-Stack" });
    await user.click(aiTab);

    expect(aiTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(
        "Automated Recruitment Selection System (Ability Examiner)"
      )
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.queryByText("Multi-Client & International Web Applications")
      ).not.toBeInTheDocument();
    });
  });
});
