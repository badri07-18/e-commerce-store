const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./server/models/User');
const Product = require('./server/models/Product');
const Order = require('./server/models/Order');
const connectDB = require('./server/config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                role: 'admin'
            },
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                role: 'user'
            }
        ]);

        const adminUser = createdUsers[0]._id;

        const sampleProducts = [
            {
                name: 'Airpods Wireless Bluetooth Headphones',
                image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                description:
                    'Bluetooth technology lets you connect it with compatible devices wirelessly High-quality AAC audio offers immersive listening experience Built-in microphone allows you to take calls while working',
                category: 'Electronics',
                price: 89.99,
                stock: 10,
            },
            {
                name: 'iPhone 11 Pro 256GB Memory',
                image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                description:
                    'Introducing the iPhone 11 Pro. A transformative triple-camera system that adds tons of capability without complexity. An unprecedented leap in battery life',
                category: 'Electronics',
                price: 599.99,
                stock: 7,
            },
            {
                name: 'Cannon EOS 80D DSLR Camera',
                image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                description:
                    'Characterized by versatile imaging specs, the Canon EOS 80D further clarifies itself using a pair of robust focusing systems and an intuitive design',
                category: 'Electronics',
                price: 929.99,
                stock: 5,
            },
            {
                name: 'Sony Playstation 4 Pro White Version',
                image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                description:
                    'The ultimate home entertainment center starts with PlayStation. Whether you are into gaming, HD movies, television, music',
                category: 'Electronics',
                price: 399.99,
                stock: 11,
            },
            {
                name: 'Logitech G-Series Gaming Mouse',
                image: 'https://images.unsplash.com/photo-1527814050087-1793c259ba58?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                description:
                    'Get a better handle on your games with this Logitech LIGHTSYNC gaming mouse. The six programmable buttons allow customization for a smooth playing experience',
                category: 'Electronics',
                price: 49.99,
                stock: 7,
            },
            {
                name: 'Amazon Echo Dot 3rd Generation',
                image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                description:
                    'Meet Echo Dot - Our most popular smart speaker with a fabric design. It is our most compact smart speaker that fits perfectly into small space',
                category: 'Electronics',
                price: 29.99,
                stock: 0,
            },
        ];

        await Product.insertMany(sampleProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
