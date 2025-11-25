const formModel = require('../model/user.model');

exports.createForm = async (req, res) => {
  try {
    const data = {
      rentalProperty: req.body.rentalProperty,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      address: req.body.address,
      stateAndCity: req.body.stateAndCity,
      MarreitalStatus: req.body.MarreitalStatus,
      dateOfBirth: new Date(req.body.dateOfBirth),
      ownCar: req.body.ownCar,
      occupation: req.body.occupation,
      wantDocument: req.body.wantDocument,
      startStayingDate: new Date(req.body.startStayingDate),
      pet: req.body.pet,
      leaseDuration: new Date(req.body.leaseDuration),
      movingInDate: new Date(req.body.movingInDate),
      payingForRent: req.body.payingForRent,
      applicationFee: req.body.applicationFee,
      secureHouse: req.body.secureHouse,
      eviction: req.body.eviction,
      signature: req.body.signature
    };

    const newForm = new formModel(data);
    await newForm.save();

    res.status(201).json({ message: "Form submitted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getform = async (req, res) =>{
  try {
    const forms = await formModel.find().sort({ _id: -1 });
    
    
    res.status(200).json({ success: true, data: forms });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
