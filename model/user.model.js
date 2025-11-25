const mongoose = require('mongoose')

const userForm = new mongoose.Schema({
    rentalProperty: {
        type: String,
        required: true,
        trim: true
    },
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: [true, "Email has been taken, please choose another one"],
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
        trim: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    phoneNumber: {
        type: String,
        required: true,
        trim: true
    },
    stateAndCity: {
        type: String,
        required: true,
        trim: true
    },
    MarreitalStatus: {
        type: String,
        required: true,
        enum: ['Yes', 'No'],
        trim: true
    },
    dateOfBirth: {
        type: Date,
        required: true,
    },    
    ownCar: {
        type: String,
        required: true,
        enum: ['Yes', 'No'],
        trim: true
    },
    occupation:{
        type: String,
        required: true,
        trim: true
    },
    wantDocument: {
        type: String,
        required: true,
        trim: true
    },
    startStayingDate: {
        type: Date,
        required: true,
    },
    pet: {
        type: String,
        required: true,
        emum: ['Yes', 'No'],
        trim: true
    },
    leaseDuration: {
        type: Date,
        required: true,
    },
    movingInDate: {
        type: Date,
        required: true,
    },
    payingForRent: {
        type: String,
        required: true,
        trim: true
    },
    applicationFee: {
        type: String,
        required: true,
        enum: ["Cashapp","PayPal","Zelle","Chime","Venmo"],
        trim: true
    },
    secureHouse: {
        type: String,
        required: true,
        enum: ['Yes', 'No'],
        trim: true
    },
    eviction: {
        type: String,
        required: true,
        trim: true
    },
    signature: {
        type: String,
        required: true,
        trim: true
    }
})

module.exports = mongoose.model('UserForm', userForm);