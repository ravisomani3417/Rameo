const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: 'Arnica Montana 30C',
    category: 'Homeopathic Remedies',
    price: 12.99,
    description: 'Natural remedy for bruises, pain, and inflammation. 30C potency.',
    stock: 50,
    image: 'https://via.placeholder.com/200x200?text=Arnica+Montana',
    ratings: [
      { user: null, rating: 5, review: 'Great for bruises!' },
      { user: null, rating: 4, review: 'Works well' }
    ],
    averageRating: 4.5
  },
  {
    name: 'Nux Vomica 200C',
    category: 'Digestive',
    price: 15.99,
    description: 'Effective for indigestion, nausea, and constipation.',
    stock: 30,
    image: 'https://via.placeholder.com/200x200?text=Nux+Vomica',
    ratings: [
      { user: null, rating: 5, review: 'Helps with digestion' }
    ],
    averageRating: 5
  },
  {
    name: 'Belladonna 6X',
    category: 'Fever & Pain',
    price: 10.99,
    description: 'Relieves sudden fever, headache, and throbbing pain.',
    stock: 40,
    image: 'https://via.placeholder.com/200x200?text=Belladonna',
    ratings: [
      { user: null, rating: 4, review: 'Good for headaches' },
      { user: null, rating: 3, review: 'Okay' }
    ],
    averageRating: 3.5
  },
  {
    name: 'Calcarea Carb 30C',
    category: 'Immune Support',
    price: 14.99,
    description: 'Supports bone health and immune system.',
    stock: 25,
    image: 'https://via.placeholder.com/200x200?text=Calcarea+Carb',
    ratings: [
      { user: null, rating: 5, review: 'Excellent' }
    ],
    averageRating: 5
  },
  {
    name: 'Rhus Tox 30C',
    category: 'Joint Pain',
    price: 13.99,
    description: 'Relieves joint and muscle pain, especially worse in damp weather.',
    stock: 35,
    image: 'https://via.placeholder.com/200x200?text=Rhus+Tox',
    ratings: [
      { user: null, rating: 4, review: 'Helps with arthritis' },
      { user: null, rating: 4, review: 'Good relief' }
    ],
    averageRating: 4
  },
  {
    name: 'Pulsatilla 200C',
    category: 'Respiratory',
    price: 16.99,
    description: 'For coughs, colds, and respiratory issues.',
    stock: 20,
    image: 'https://via.placeholder.com/200x200?text=Pulsatilla',
    ratings: [
      { user: null, rating: 5, review: 'Clears congestion' }
    ],
    averageRating: 5
  },
  {
    name: 'Sulphur 30C',
    category: 'Skin Conditions',
    price: 11.99,
    description: 'Treats various skin conditions and allergies.',
    stock: 45,
    image: 'https://via.placeholder.com/200x200?text=Sulphur',
    ratings: [
      { user: null, rating: 4, review: 'Helps with eczema' }
    ],
    averageRating: 4
  },
  {
    name: 'Ignatia Amara 30C',
    category: 'Emotional Support',
    price: 17.99,
    description: 'For grief, anxiety, and emotional distress.',
    stock: 15,
    image: 'https://via.placeholder.com/200x200?text=Ignatia+Amara',
    ratings: [
      { user: null, rating: 5, review: 'Calms emotions' },
      { user: null, rating: 4, review: 'Very helpful' }
    ],
    averageRating: 4.5
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const existingProducts = await Product.find();
    if (existingProducts.length === 0) {
      await Product.insertMany(sampleProducts);
      console.log('Sample products inserted');
    } else {
      console.log('Products already exist in database');
    }

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDatabase();