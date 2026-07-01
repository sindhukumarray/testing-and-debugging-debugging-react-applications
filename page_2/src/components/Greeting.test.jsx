import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

test("renders Hello World text", () => {

  render(<Greeting />);

  expect(
    screen.getByText(/hello, world!/i)
  ).toBeInTheDocument();

});