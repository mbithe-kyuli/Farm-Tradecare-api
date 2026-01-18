// In-memory store for farmers data
// Test/seed data for development
const farmers = [
  {
    id: '1',
    name: 'John Doe',
    farmSize: '50 acres',
    cropType: 'Maize',
    status: 'pending',
  },
  {
    id: '2',
    name: 'Jane Smith',
    farmSize: '30 acres',
    cropType: 'Rice',
    status: 'certified',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    farmSize: '75 acres',
    cropType: 'Wheat',
    status: 'declined',
  },
  {
    id: '4',
    name: 'Mary Williams',
    farmSize: '45 acres',
    cropType: 'Maize',
    status: 'certified',
  },
  {
    id: '5',
    name: 'James Brown',
    farmSize: '60 acres',
    cropType: 'Soybeans',
    status: 'pending',
  },
];

module.exports = farmers;

