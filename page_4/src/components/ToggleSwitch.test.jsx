import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ToggleSwitch from "./ToggleSwitch";

test("toggles switch", async () => {

  render(<ToggleSwitch />);

  expect(screen.getByText("OFF")).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button")
  );

  expect(screen.getByText("ON")).toBeInTheDocument();

});