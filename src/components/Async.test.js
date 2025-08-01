import { render, screen } from "@testing-library/react";
import Async from "./Async";
describe("Async component", () => {
  test("renders post if requst succeeds", async () => {
    window.fetch = jest.fn();
    window.fetch.mockResolvedValueOnce({
      json: async () => [{ id: "p1", title: "First post" }],
    });

    render(<Async />);
    const fetchElement = await screen.findAllByRole("listitem");
    expect(fetchElement).not.toHaveLength(0);
  });
});
