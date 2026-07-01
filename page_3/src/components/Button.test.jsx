import { render, screen } from "@testing-library/react";
import Button from "./Button";

test("renders button label", () => {
  render(<Button label="Submit" />);

  expect(
    screen.getByText("Submit")
  ).toBeInTheDocument();
});