import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectsSection } from "@/components/ProjectsSection";
import { projects, type ProjectItem } from "@/data/portfolio";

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

  it("opens the screenshot preview modal, navigates slides, and closes on Escape", async () => {
    const user = userEvent.setup();
    const mockProjects: ProjectItem[] = [
      {
        ...projects[0],
        screenshots: [
          {
            src: "/projects/ability-examiner/dashboard.png",
            alt: "Dashboard screen",
            caption: "Filament admin dashboard overview.",
          },
          {
            src: "/projects/ability-examiner/evaluation.png",
            alt: "Evaluation screen",
            caption: "Automated C4.5 evaluation result.",
          },
        ],
      },
    ];

    render(<ProjectsSection items={mockProjects} />);

    const previewButton = screen.getByRole("button", {
      name: /preview ui screenshots for/i,
    });
    expect(previewButton).toHaveTextContent("Preview UI (2)");

    await user.click(previewButton);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByText("Filament admin dashboard overview.")
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next screenshot/i }));
    expect(
      await screen.findByText("Automated C4.5 evaluation result.")
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
