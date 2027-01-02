
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import { getButtonCellElement } from "../Elems/MainElems/Sudoku.testUtils";
import BOARDS from "./boards";
import { importBoard, visuallyCurrentStrategy, currentStrategyIndex, switchTab } from "../testUtils";

vi.setConfig({ testTimeout: 17000 });

beforeEach(() => {
   render(<App />);
   switchTab("strategies");
})

test("Import board", async () => {
   await importBoard(BOARDS["swordfish wow"])
   await waitFor(() => {
      expect(getButtonCellElement(8, 0)).toHaveTextContent("4")
   })
})


test("No visuallyCurrentStrategy by default", () => {
   expect(visuallyCurrentStrategy()).toBeUndefined()
})

test.each([false, true])("Re-enabling candidate propagation runs it again (already selected: %s)", async (selected) => {
   await importBoard('1' + '.'.repeat(80))
   if (selected) {
      userEvent.click(screen.getByRole("button", { name: "step" }))
   }
   await waitFor(() => expect(currentStrategyIndex()).toBe(selected ? 0 : -2))

   const toggle = screen.getByRole("switch", { name: "Toggle Update candidates" })
   userEvent.click(toggle)
   userEvent.click(screen.getByRole("button", { name: "go" }))
   await waitFor(() => expect(screen.getByRole("status", { name: "Status for XY Chain" })).toHaveTextContent("No"), { timeout: 10_000 })
   expect(getButtonCellElement(0, 1)).toHaveTextContent(/^$/)
   expect(screen.getByRole("status", { name: "Status for Update candidates" })).toHaveTextContent(/^$/)

   userEvent.click(toggle)
   userEvent.click(screen.getByRole("button", { name: "go" }))
   await waitFor(() => expect(screen.getByRole("status", { name: "Status for Update candidates" })).toHaveTextContent("20"))
   expect(getButtonCellElement(0, 1)).toHaveTextContent(/^23456789$/)
   expect(getButtonCellElement(1, 1)).toHaveTextContent(/^23456789$/)
   expect(getButtonCellElement(4, 4)).toHaveTextContent(/^$/)
})

test("Strategy index starts at 0", async () => {
   await importBoard(BOARDS["Simple sudoku"])

   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(0))
})

// I have to do a "waitFor" after each click event
// For some reason it doesn't update
test("Strategy index goes to 1 next", async () => {
   await importBoard(BOARDS["Simple sudoku"])

   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(0))

   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(1))
})

test("Stays at first strategy when board is invalid", async () => {
   await importBoard(BOARDS["Invalid board"])
   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(screen.getByRole("status", { name: "Status for Check for solved" })).toHaveTextContent(/^Error!$/))
   expect(currentStrategyIndex()).toBe(0)
   expect(screen.getByRole("status", { name: "" })).toHaveClass("error")
})

test("After a strategy success, the index is 0 again", async () => {
   console.time('long test')
   await importBoard(BOARDS["Simple sudoku"])

   userEvent.click(screen.getByRole("button", { name: "go" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(1))

   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(0))
   console.timeEnd('long test')
})

test("It skips over a disabled strategy", async () => {
   await importBoard(BOARDS["Simple sudoku"])

   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(0))

   userEvent.click(screen.getByRole("switch", { name: "Toggle Update candidates" })) // See getTogglers in Aside.test.tsx

   userEvent.click(screen.getByRole("button", { name: "step" }))
   await waitFor(() => expect(currentStrategyIndex()).toBe(2)) // 0 indexing
})

