import { load } from 'js-yaml';

const parse = (text, extension) => {
    if (extension === '.json') {
        return JSON.parse(text);
    }

    if (extension === '.yaml' || extension === '.yml') {
        return load(text);
    }

    throw new Error(`Unsupported file extension: ${extension || '(none)'}`);
};

export default parse;
