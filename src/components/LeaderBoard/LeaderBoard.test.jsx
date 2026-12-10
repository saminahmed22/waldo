import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Component
import LeaderBoard from "./LeaderBoard";

describe("LeaderBoard componenet", async () => {
  const apiResponse = {
    participents: [
      { username: "test2", time: 40 },
      { username: "test", time: 55 },
      { username: "test3", time: 80 },
      { username: "test4", time: 100 },
    ],
  };

  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(apiResponse),
    }),
  );

  it("should do an initial API call", async () => {
    await act(async () => render(<LeaderBoard />));

    expect(window.fetch).toHaveBeenCalledTimes(1);
  });

  //   it("should call API on demand", async () => {
  //     const user = userEvent.setup();

  //     render(<LeaderBoard />);

  //     const refreshBtn = screen.getByLabelText("Refresh");

  //     await waitFor(() => {
  //       expect(refreshBtn).toBeEnabled();
  //     });

  //     await user.click(refreshBtn);
  //     await waitFor(() => {
  //       expect(refreshBtn).toBeEnabled();
  //     });

  //     await user.click(refreshBtn);
  //     await waitFor(() => {
  //       expect(refreshBtn).toBeEnabled();
  //     });

  //     await user.click(refreshBtn);
  //     await waitFor(() => {
  //       expect(refreshBtn).toBeEnabled();
  //     });

  //     expect(window.fetch).toHaveBeenCalledTimes(4);
  //   });

  it("should render cards based on fetched data", async () => {
    await act(async () => {
      render(<LeaderBoard />);
    }).then(() => {
      expect(screen.getAllByRole("row")[0]).toHaveTextContent("wallahi");
    });
  });
});
