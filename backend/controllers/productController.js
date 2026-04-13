const Product = require('../models/Product');

const sampleProducts = [
  {
    _id: 'sample1',
    name: 'Arnica Montana 30C',
    category: 'Homeopathic Remedies',
    price: 12.99,
    description: 'Natural remedy for bruises, pain, and inflammation. 30C potency.',
    stock: 50,
    image: '/images/arnica-montana.svg',
    ratings: [
      { user: null, rating: 5, review: 'Great for bruises!' },
      { user: null, rating: 4, review: 'Works well' }
    ],
    averageRating: 4.5
  },
  {
    _id: 'sample2',
    name: 'Nux Vomica 200C',
    category: 'Digestive',
    price: 15.99,
    description: 'Effective for indigestion, nausea, and constipation.',
    stock: 30,
    image: '/images/nux-vomica.svg',
    ratings: [
      { user: null, rating: 5, review: 'Helps with digestion' }
    ],
    averageRating: 5
  },
  {
    _id: 'sample3',
    name: 'Belladonna 6X',
    category: 'Fever & Pain',
    price: 10.99,
    description: 'Relieves sudden fever, headache, and throbbing pain.',
    stock: 40,
    image: '/images/belladonna.svg',
    ratings: [
      { user: null, rating: 4, review: 'Good for headaches' },
      { user: null, rating: 3, review: 'Okay' }
    ],
    averageRating: 3.5
  },
  {
    _id: 'sample4',
    name: 'Calcarea Carb 30C',
    category: 'Immune Support',
    price: 14.99,
    description: 'Supports bone health and immune system.',
    stock: 25,
    image: '/images/calcarea-carb.svg',
    ratings: [
      { user: null, rating: 5, review: 'Excellent' }
    ],
    averageRating: 5
  },
  {
    _id: 'sample5',
    name: 'Rhus Tox 30C',
    category: 'Joint Pain',
    price: 13.99,
    description: 'Relieves joint and muscle pain, especially worse in damp weather.',
    stock: 35,
    image: '/images/rhus-tox.svg',
    ratings: [
      { user: null, rating: 4, review: 'Helps with arthritis' },
      { user: null, rating: 4, review: 'Good relief' }
    ],
    averageRating: 4
  },
  {
    _id: 'sample6',
    name: 'Pulsatilla 200C',
    category: 'Respiratory',
    price: 16.99,
    description: 'For coughs, colds, and respiratory issues.',
    stock: 20,
    image: '/images/pulsatilla.svg',
    ratings: [
      { user: null, rating: 5, review: 'Clears congestion' }
    ],
    averageRating: 5
  },
  {
    _id: 'sample7',
    name: 'Sulphur 30C',
    category: 'Skin Conditions',
    price: 11.99,
    description: 'Treats various skin conditions and allergies.',
    stock: 45,
    image: '/images/sulphur.svg',
    ratings: [
      { user: null, rating: 4, review: 'Helps with eczema' }
    ],
    averageRating: 4
  },
  {
    _id: 'sample8',
    name: 'Ignatia Amara 30C',
    category: 'Emotional Support',
    price: 17.99,
    description: 'For grief, anxiety, and emotional distress.',
    stock: 15,
    image: '/images/ignatia-amara.svg',
    ratings: [
      { user: null, rating: 5, review: 'Calms emotions' },
      { user: null, rating: 4, review: 'Very helpful' }
    ],
    averageRating: 4.5
  }
];

exports.getProducts = async (req, res) => {
  try {
    // For demo purposes, return sample data without database dependency
    res.json(sampleProducts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createProduct = async (req, res) => {
  const { name, category, price, description, stock, image } = req.body;
  try {
    const product = new Product({ name, category, price, description, stock, image });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};