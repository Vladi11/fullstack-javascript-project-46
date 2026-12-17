#!/usr/bin/env node

import { parseArgs } from 'node:util';
import genDiff from '../src/gendiff.js';

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        help: {
            type: 'boolean',
            short: 'h',
        },
        version: {
            type: 'boolean',
            short: 'V',
        },
        format: {
            type: 'string',
            short: 'f',
            default: 'stylish',
        },
    },
});

if (values.help) {
    console.log(`
    Usage: gendiff [options] <filepath1> <filepath2>

    Compares two configuration files and shows a difference.

    Options:
        -V, --version        output the version number
        -f, --format <type>  output format: stylish, plain, json (default: stylish)
        -h, --help           display help for command
    `);
}

if (values.version) {
    console.log('1.0.0');
}

if (!values.help && !values.version) {
    try {
        if (positionals.length !== 2) {
            throw new Error(
                'Expected two file paths. Usage: gendiff [options] <filepath1> <filepath2>',
            );
        }

        const [filepath1, filepath2] = positionals;
        console.log(genDiff(filepath1, filepath2, values.format));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
