import { readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import buildDiff from './buildDiff.js';
import formatDiff from './formatters/index.js';
import parse from './parsers.js';

const getFileData = (filePath) => {
    const absolutePath = resolve(filePath);
    const text = readFileSync(absolutePath, 'utf8');
    const data = parse(text, extname(absolutePath));

    return data;
};

const genDiff = (filePath1, filePath2, format = 'stylish') => {
    const data1 = getFileData(filePath1);
    const data2 = getFileData(filePath2);

    const diff = buildDiff(data1, data2);

    return formatDiff(diff, format);
};

export default genDiff;
