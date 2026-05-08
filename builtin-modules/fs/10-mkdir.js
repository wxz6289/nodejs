import { mkdir } from "node:fs/promises";
import {join} from 'path';

try {
  await mkdir(join(import.meta.dirname, "test/subtest"), { recursive: true });
} catch (e) {
  console.error(e);
}
