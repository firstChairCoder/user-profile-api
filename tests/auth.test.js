const request = require("supertest");
const app = require("../app");

describe("Auth API", () => {
  it("registers a user", async () => {
    const res = await request(app)
      .post("/api/register")
      .send({ email: "test@test.com", password: "123456" });

    expect(res.statusCode).toBe(201);
  });

  it("logs in a user", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({ email: "test@test.com", password: "123456" });

    expect(res.body.token).toBeDefined();
  });
});
