import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/gendiff.js';

const fixturesDir = resolve(import.meta.dirname, '../__fixtures__');
const expected = readFileSync(resolve(fixturesDir, 'stylish.txt'), 'utf8')
    .replace(/\r\n/g, '\n')
    .trimEnd();

test.each([
    ['JSON', 'nested1.json', 'nested2.json'],
    ['YAML', 'nested1.yaml', 'nested2.yaml'],
])('compares nested %s files in stylish format', (_format, firstFile, secondFile) => {
    const firstPath = resolve(fixturesDir, firstFile);
    const secondPath = resolve(fixturesDir, secondFile);

    expect(genDiff(firstPath, secondPath)).toBe(expected);
    expect(genDiff(firstPath, secondPath, 'stylish')).toBe(expected);
});
