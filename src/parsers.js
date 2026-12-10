const parse = (text, extension) => {
    if (extension === '.json') {
        return JSON.parse(text);
    }
};

export default parse;
