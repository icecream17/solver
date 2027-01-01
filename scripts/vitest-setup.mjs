// AI-written temporary Jest API bridge while both runners exercise the same tests.
// Remove when the Jest test path is retired.
import { vi } from 'vitest'

globalThis.jest = {
   fn: vi.fn,
   spyOn: vi.spyOn,
   restoreAllMocks: vi.restoreAllMocks,
   setTimeout: testTimeout => vi.setConfig({ testTimeout }),
}
