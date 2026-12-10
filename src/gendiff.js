import { readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import lodash from 'lodash';
import parse from './parsers.js';

const getFileData = (filePath) => {
    const absolutePath = resolve(filePath);
    const text = readFileSync(absolutePath, 'utf8');
    const data = parse(text, extname(absolutePath));

    return data;
}

const genDiff = (filePath1, filePath2) => {
    const data1 = getFileData(filePath1);
    const data2 = getFileData(filePath2);

    const uniqueKeys = lodash.union(Object.keys(data1), Object.keys(data2));
    const sortedKeys = lodash.sortBy(uniqueKeys);

    const lines = sortedKeys.flatMap((key) => {
        if (!Object.hasOwn(data1, key)) {
            return [`  + ${key}: ${data2[key]}`];
        }

        if (!Object.hasOwn(data2, key)) {
            return [`  - ${key}: ${data1[key]}`];
        }

        if (data1[key] === data2[key]) {
            return [`    ${key}: ${data1[key]}`];
        }

        return [
            `  - ${key}: ${data1[key]}`,
            `  + ${key}: ${data2[key]}`,
        ];
    });

    return ['{', ...lines, '}'].join('\n');
};

export default genDiff;