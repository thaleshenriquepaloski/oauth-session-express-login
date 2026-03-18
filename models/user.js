const bcrypt = require('bcrypt');
const getDb = require('../util/database').getDb;

class User {
    constructor(userName, email, password) {
        this.userName = userName
        this.email = email
        this.password = password
    }

    async create() {
        const db = getDb();
        return db.collection('users').insertOne(this)
    }

    static async findOne(dto) {
        const db = getDb();
        const user = await db.collection('users').findOne({
            email: dto.email
        });
        if(!user) return null;
        
        const hash = user.password;
        const password = dto.password;
        const passwordMatch = await bcrypt.compare(password, hash);

        if(passwordMatch) return user
        return null;

    }
}

module.exports = User;