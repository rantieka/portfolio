import { contactSchema } from "@/lib/validations/contact";

describe("contactSchema validation", () => {
  it("accepts a valid contact payload", () => {
    const result = contactSchema.safeParse({
      name: "Ranti Eka",
      email: "ranti@example.com",
      subject: "Frontend Collaboration",
      message: "Hello! I would love to collaborate on an upcoming web project.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects short names, invalid emails, and brief messages", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      expect(fieldErrors.name).toBeDefined();
      expect(fieldErrors.email).toBeDefined();
      expect(fieldErrors.subject).toBeDefined();
      expect(fieldErrors.message).toBeDefined();
    }
  });
});
