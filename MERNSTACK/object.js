let rohit = {
    test: {
        runs: 4301,
        matches: 67
    },
    odi: {
        runs: 11168,
        matches: 273
    },
    t20: {
        runs: 4231,
        matches: 159
    }
};

for(let key in rohit)
{
   console.log(key)
    // console.log('${test[key]}:${odi[key]}:${t20[key]}');
}