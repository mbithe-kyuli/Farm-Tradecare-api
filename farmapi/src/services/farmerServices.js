const farmers = require("../data/farmerStore");
const { v4: uuidv4 } = require("uuid");

function registerFarmer(data) {
    const farmer = {
        id: uuidv4(),
        name: data.name,
        farmSize: data.farmSize,
        cropType: data.cropType,
        status: "pending"
    };
    farmers.push(farmer);
    return farmer;
}

function getAllFarmers() {
    return farmers;
}

function updateStatus(id, status) {
    const farmer = farmers.find(f => f.id === id);
    if (!farmer) return null;
    farmer.status = status;
    return farmer;
}

function getFarmerStatus(id) {
    return farmers.find(f => f.id === id);
}

module.exports = {
    registerFarmer,
    getAllFarmers,
    updateStatus,
    getFarmerStatus
};
