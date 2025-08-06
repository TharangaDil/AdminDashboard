const bcrypt = require('bcryptjs');

const hashPassword = async () => {
  const plainPassword = 'admin123'; // Replace want psw to convert
  const hashed = await bcrypt.hash(plainPassword, 10);
  console.log('Hashed Password:', hashed);
};

hashPassword();
