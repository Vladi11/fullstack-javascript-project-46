import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/gendiff.js';

const fixturesDir = resolve(import.meta.dirname, '../__fixtures__');
const expected = readFileSync(resolve(fixturesDir, 'stylish.txt'), 'utf8')
    .replace(/\r\n/g, '\n')
    .trimEnd();

const inputFiles = [
    ['JSON', 'nested1.json', 'nested2.json'],
    ['YAML', 'nested1.yaml', 'nested2.yaml'],
];

test.each(inputFiles)(
    'compares nested %s files in stylish format',
    (_format, firstFile, secondFile) => {
        const firstPath = resolve(fixturesDir, firstFile);
        const secondPath = resolve(fixturesDir, secondFile);

        expect(genDiff(firstPath, secondPath)).toBe(expected);
        expect(genDiff(firstPath, secondPath, 'stylish')).toBe(expected);
    },
);

test.each(inputFiles)(
    'compares nested %s files in plain format',
    (_format, firstFile, secondFile) => {
        const firstPath = resolve(fixturesDir, firstFile);
        const secondPath = resolve(fixturesDir, secondFile);
        const expectedPlain = readFileSync(resolve(fixturesDir, 'plain.txt'), 'utf8')
            .replace(/\r\n/g, '\n')
            .trimEnd();

        expect(genDiff(firstPath, secondPath, 'plain')).toBe(expectedPlain);
    },
);

test.each(inputFiles)(
    'compares nested %s files in json format',
    (_format, firstFile, secondFile) => {
        const firstPath = resolve(fixturesDir, firstFile);
        const secondPath = resolve(fixturesDir, secondFile);
        const expectedJson = JSON.parse(
            readFileSync(resolve(fixturesDir, 'expected-diff.json'), 'utf8'),
        );

        expect(JSON.parse(genDiff(firstPath, secondPath, 'json'))).toEqual(expectedJson);
    },
);
