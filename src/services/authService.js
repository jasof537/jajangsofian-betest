const bcrypt = require('bcryptjs');
const AccountLogin = require('../models/AccountLogin');
const UserInfo = require('../models/UserInfo');
const { signToken } = require('../utils/jwt');
async function login(accountId, password) {
  const account = await AccountLogin.findOne({ accountId });
  if (!account || !(await bcrypt.compare(password, account.password))) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  account.lastLoginDateTime = new Date(); await account.save();
  const user = await UserInfo.findOne({ userId: account.userId }).lean();
  return { token: signToken({ accountId: account.accountId, userId: account.userId, role: user?.role }), user };
}
module.exports = { login };
