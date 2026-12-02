import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/ContactForm";

describe("ContactForm", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        message: "Thank you for reaching out! Your message has been received.",
      }),
    }) as unknown as typeof fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("displays Zod validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(
      await screen.findByText(/please enter at least 2 characters/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/email address is required/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/subject should be at least 3 characters/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/at least 15 characters/i)
    ).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("submits valid form values and renders the confirmation message", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText(/your name/i), "Sarah Chen");
    await user.type(screen.getByLabelText(/email address/i), "sarah@studio.dev");
    await user.type(
      screen.getByLabelText(/subject/i),
      "Design System Opportunity"
    );
    await user.type(
      screen.getByLabelText(/message/i),
      "Hi Ranti, we loved your minimalist portfolio and would love to chat!"
    );

    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/contact",
        expect.objectContaining({
          method: "POST",
        })
      );
    });

    expect(
      await screen.findByRole("heading", { name: /message sent/i })
    ).toBeInTheDocument();
  });
});
