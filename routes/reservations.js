const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

//create Reservation
router.post('/',async(req,res)=>{
    const newReservation = new Reservation(req.body);
    await newReservation.save();
    res.send('Reservation Created');
});

// Get All Reservation
router.get('/', async(req,res)=>{
    const reservations = await Reservation.find();
    res.json(reservations);
});

// update Reservation 
router.put('/:id', async(req,res)=>{
    await Reservation.findByIdAndUpdate(req.params.id, req.body);
    res.send("Reservation update succesfully");
});

//delete reservation
router.delete('/:id', async(req,res)=>{
    await Reservation.findByIdAndDelete(req.params.id);
    res.send('Reservation Deleted');
});

module.exports = router;