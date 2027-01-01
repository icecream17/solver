import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Solver from '../Api/Solver';
import Sudoku from '../Api/Spaces/Sudoku';
import { switchTab } from '../testUtils';
import Aside from './Aside';

beforeEach(() => {
   const sudoku = new Sudoku()
   render(<Aside sudoku={sudoku} solver={new Solver(sudoku)} />);
})

function getTogglers () {
   switchTab('strategies')

   try {
      return screen.getAllByRole('checkbox')
   } catch (error) {
      if (error instanceof Error && error.name === "TestingLibraryElementError") {
         return screen.getAllByRole('switch')
      } else {
         throw error
      }
   }
}

test('togglers have accessible role', () => {
   expect(getTogglers).not.toThrow()
})

test('the togglers toggle the strategy item', () => {
   // The listItem is the parent of a label.
   // Remember that the checkbox has a label.
   const someCheckbox = getTogglers()[0]
   const listItem = someCheckbox.parentElement as HTMLElement

   expect(listItem).not.toBeNull()

   // Initially checked
   expect(someCheckbox).toBeChecked()
   expect(listItem).not.toHaveClass('disabled')

   userEvent.click(someCheckbox)
   expect(someCheckbox).not.toBeChecked()
   expect(listItem).toHaveClass('disabled')

   userEvent.click(someCheckbox)
   expect(someCheckbox).toBeChecked()
   expect(listItem).not.toHaveClass('disabled')
})

test('strategy togglers reflect disabled state after switching tabs', () => {
   switchTab('strategies')
   const updateCandidates = () => screen.getByRole('switch', { name: 'Toggle Update candidates' })
   userEvent.click(updateCandidates())
   expect(updateCandidates()).not.toBeChecked()

   switchTab('solving tools')
   expect(screen.queryByRole('switch', { name: 'Toggle Update candidates' })).not.toBeInTheDocument()
   switchTab('strategies')

   expect(updateCandidates()).not.toBeChecked()
   expect(screen.getByRole('listitem', { name: 'Update candidates' })).toHaveClass('disabled')
   expect(screen.getByRole('switch', { name: 'Toggle Hidden singles' })).toBeChecked()

   userEvent.click(updateCandidates())
   switchTab('solving tools')
   switchTab('strategies')
   expect(updateCandidates()).toBeChecked()
   expect(screen.getByRole('listitem', { name: 'Update candidates' })).not.toHaveClass('disabled')
})
