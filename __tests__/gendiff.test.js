import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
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

test('reports a missing input file', () => {
    const missing = resolve(fixturesDir, 'missing.json');
    const second = resolve(fixturesDir, 'nested2.json');

    expect(() => genDiff(missing, second)).toThrow(/ENOENT/);
});

test('rejects an unsupported input file extension', () => {
    const first = resolve(fixturesDir, 'plain.txt');
    const second = resolve(fixturesDir, 'nested2.json');

    expect(() => genDiff(first, second)).toThrow('Unsupported file extension: .txt');
});

test('rejects an unsupported output format', () => {
    const first = resolve(fixturesDir, 'nested1.json');
    const second = resolve(fixturesDir, 'nested2.json');

    expect(() => genDiff(first, second, 'xml')).toThrow('Unsupported format: xml');
});

test.each([[], ['file.json'], ['a', 'b', 'c']])(
    'CLI rejects an incorrect number of paths (case %#)',
    (...args) => {
        const cli = resolve(import.meta.dirname, '../bin/gendiff.js');
        const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

        expect(result.status).toBe(1);
        expect(result.stderr).toContain('Usage: gendiff');
        expect(result.stdout).toBe('');
    },
);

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
