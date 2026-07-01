import {render,screen} from "@testing-library/react";

import Welcome from "./Welcome";

import {test,expect} from "vitest";

test("shows heading",()=>{

render(<Welcome/>);

// Wrong Selector

expect(

screen.getByText("Welcome React")

).toBeInTheDocument();

});