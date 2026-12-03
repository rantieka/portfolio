/**
 * @jest-environment node
 */
import { POST } from "@/app/api/contact/route";

describe("POST /api/contact", () => {
  const originalFetch = global.fetch;
  const originalEnv = process.env;

  const validPayload = {
    name: "Sarah Chen",
    email: "sarah@studio.dev",
    subject: "Design System Opportunity",
    message: "Hi Ranti, we loved your minimalist portfolio and would love to chat!",
    website: "",
  };

  beforeEach(() => {
    process.env = {
      ...originalEnv,
      RESEND_API_KEY: "re_test_123",
      CONTACT_TO_EMAIL: "recipient@example.com",
    };
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: "email_123" }),
    }) as unknown as typeof fetch;
  });

  afterEach(() => {
    process.env = originalEnv;
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("forwards valid messages to Resend and sets reply_to", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer re_test_123",
        }),
      })
    );

    const [, fetchInit] = (global.fetch as jest.Mock).mock.calls[0];
    const sentBody = JSON.parse(fetchInit.body as string);
    expect(sentBody.reply_to).toBe("sarah@studio.dev");
    expect(sentBody.to).toEqual(["recipient@example.com"]);
  });

  it("silently drops spam when the honeypot field is filled", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...validPayload, website: "https://spam-bot.example" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("returns 503 when RESEND_API_KEY is missing", async () => {
    delete process.env.RESEND_API_KEY;
    jest.spyOn(console, "error").mockImplementation(() => {});

    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });

    const res = await POST(req);
    expect(res.status).toBe(503);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
