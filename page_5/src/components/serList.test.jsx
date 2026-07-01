import { render, screen } from "@testing-library/react";
import { vi, test, expect } from "vitest";
import axios from "axios";
import UserList from "./UserList";

vi.mock("axios");

test("shows users", async () => {

  axios.get.mockResolvedValue({
    data: [
      { id: 1, name: "Sindhu" },
      { id: 2, name: "Rahul" },
    ],
  });

  render(<UserList />);

  expect(await screen.findByText("Sindhu")).toBeInTheDocument();

  expect(screen.getByText("Rahul")).toBeInTheDocument();

});