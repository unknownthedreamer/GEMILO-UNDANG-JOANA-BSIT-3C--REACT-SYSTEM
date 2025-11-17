const bcrypt = require('bcryptjs');

bcrypt.hash('123456', 10)
  .then(hash => {
    console.log('\n========================================');
    console.log('BCRYPT HASH FOR PASSWORD: 123456');
    console.log('========================================\n');
    console.log(hash);
    console.log('\n========================================\n');
    console.log('Copy this hash and use it in the SQL file.\n');
  })
  .catch(err => console.error('Error:', err));

