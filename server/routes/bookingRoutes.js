/*import express from 'express';
import { 
    checkAvailabilityAPI, 
    createBooking, 
    getHotelBookings,
     getUserBookings
 } from '../controllers/bookingController.js';
import {protect} from '../middleware/authMiddleware.js'

const bookingRouter=express.Router();//created router
//adding different api end points
bookingRouter.post('/check-availability',checkAvailabilityAPI)
bookingRouter.post('/book',protect,createBooking);
bookingRouter.get('/user',protect,getUserBookings);
bookingRouter.get('/hotel',protect,getHotelBookings);

export default bookingRouter*/