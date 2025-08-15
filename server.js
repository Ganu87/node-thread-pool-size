
const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const PORT = process.env.PORT || 3000;

//process.env.UV_THREADPOOL_SIZE =4;
console.log('UV_THREADPOOL_SIZE:', process.env.UV_THREADPOOL_SIZE);

app.get('/', async (req, res) => {
    const myString = 'hello123';

    const hashed = await bcrypt.hash(myString, 10);
    //console.log('Hashed value:', hashed);

    const isMatch = await bcrypt.compare(myString, hashed);
    //console.log('Match:', isMatch);
    res.status(200).send(isMatch);
})

app.listen(PORT, () => { console.log(`app running on port ${PORT}`) })

