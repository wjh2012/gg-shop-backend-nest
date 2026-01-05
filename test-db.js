const typeorm = require('typeorm');
const path = require('path');

const entitiesPath = './dist/**/*.entity.js';
console.log('Entities path:', entitiesPath);

const ds = new typeorm.DataSource({
    type: 'sqlite',
    database: 'test.db',
    synchronize: true,
    entities: [entitiesPath]
});

console.log('Attempting to connect to SQLite with entities...');
ds.initialize()
    .then(() => {
        console.log('SQLite Connection Success');
        process.exit(0);
    })
    .catch((err) => {
        console.error('SQLite Connection Error:', err);
        process.exit(1);
    });
