import { render, screen } from "@testing-library/react";

import Clock from "./Clock";

describe("Clock", () => {
  it("should show correct amount in seconds", () => {
    render(<Clock seconds={15} />);

    expect(screen.getAllByRole("paragraph")[1]).toHaveTextContent(15);
  });

  it("should convet excess seconds into minutes", () => {
    render(<Clock seconds={150} />);

    expect(screen.getAllByRole("paragraph")[1]).toHaveTextContent("02 : 30");
  });
});
