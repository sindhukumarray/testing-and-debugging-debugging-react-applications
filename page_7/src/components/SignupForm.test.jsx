import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, test, expect } from "vitest";
import SignupForm from "./SignupForm";

test("signup flow", async () => {

  const onSignup = vi.fn();

  render(
    <SignupForm onSignup={onSignup}/>
  );

  await userEvent.click(
    screen.getByRole("button")
  );

  expect(
    screen.getByText("All fields are required")
  ).toBeInTheDocument();

  await userEvent.type(
    screen.getByPlaceholderText("Name"),
    "Sindhu"
  );

  await userEvent.type(
    screen.getByPlaceholderText("Email"),
    "sindhu@gmail.com"
  );

  await userEvent.click(
    screen.getByRole("button")
  );

  expect(onSignup).toHaveBeenCalled();

});