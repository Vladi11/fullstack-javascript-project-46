import { load } from 'js-yaml';

const parse = (text, extension) => {
    if (extension === '.json') {
        return JSON.parse(text);
    }

    if (extension === '.yaml' || extension === '.yml') {
        return load(text);
    }
};

export default parse;
