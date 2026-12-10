import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/gendiff.js';

test('compares two flat JSON files', () => {
    const fixturesDir = resolve(import.meta.dirname, '../__fixtures__');
    const filePath1 = resolve(fixturesDir, 'file1.json');
    const filePath2 = resolve(fixturesDir, 'file2.json');
    const expected = readFileSync(resolve(fixturesDir, 'expected.txt'), 'utf8').replace(
        /\r\n/g,
        '\n',
    );

    expect(genDiff(filePath1, filePath2)).toBe(expected);
});

test('compares two flat YAML files', () => {
    const fixturesDir = resolve(import.meta.dirname, '../__fixtures__');
    const filePath1 = resolve(fixturesDir, 'file1.yaml');
    const filePath2 = resolve(fixturesDir, 'file2.yaml');
    const expected = readFileSync(resolve(fixturesDir, 'expected.txt'), 'utf8').replace(
        /\r\n/g,
        '\n',
    );

    expect(genDiff(filePath1, filePath2)).toBe(expected);
});
