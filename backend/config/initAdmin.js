import bcrypt from 'bcryptjs';
import { Op } from 'sequelize';
import User from '../models/User.js';

export async function initializeAdmin() {
    try {
        // Check for existing admin using both username and email
        const [adminUser, created] = await User.findOrCreate({
            where: {
                [Op.or]: [
                    { email: 'usanasequeen@gmail.com' },
                    { username: 'Doris' }
                ]
            },
            defaults: {
                username: 'Doris',
                email: 'usanasequeen@gmail.com',
                password: await bcrypt.hash('Password123!', 10),
                firstName: 'Queen',
                lastName: 'Doris',
                role: 'admin',
                isVerified: true,
                phoneNumber: '+250788510570',
                createdAt: new Date(),
                updatedAt: new Date()
            }
        });

        if (created) {
            console.log('Admin user created successfully');
        } else {
            console.log('Admin user already exists');
        }
    } catch (error) {
        console.error('Error initializing admin user:', error);
    }
}