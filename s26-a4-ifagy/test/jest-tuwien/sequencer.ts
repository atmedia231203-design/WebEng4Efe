import { BaseSequencer, type TestSpecification } from "vitest/node";

export class CustomSequencer extends BaseSequencer {
  async sort(tests: TestSpecification[]) {
    // Sort by test file name
    return tests.sort((a, b) => a.moduleId.localeCompare(b.moduleId));
  }
}
