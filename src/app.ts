import cookieParser from 'cookie-parser'
import cors from 'cors'
import express, { Application, NextFunction, Request, Response } from 'express'
import httpStatus from "http-status"
import config from './app/config'
import { globalErrorHandler } from './app/middleware/globalErrorHandler'
import { notFound } from './app/middleware/notFound'
import { AuthRoutes } from './app/module/auth/auth.route'
import { userRoutes } from './app/module/user/user.route'
import { getBkashIdToken } from './app/lib/bkash'
import { sendResponse } from './app/utils/sendResponse'
import { appointmentRoutes } from './app/module/appointment/appointment.route'
import { scheduleRoutes } from './app/module/schedule/schedule.route'
import { paymentRoutes } from './app/module/payment/payment.route'
import { doctorRoutes } from './app/module/doctor/doctor.route'
import { analyticsRoutes } from './app/module/analytics/analytics.route'

const app: Application = express();

app.use(
    cors({
        origin: config.frontend_url,
        credentials: true,
    }),
)

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }))

// Middleware to parse JSON bodies
app.use(express.json())
app.use(cookieParser())

app.use('/api/v1/auth', AuthRoutes);
app.use('/api/v1/user',userRoutes);
app.use('/api/v1/appointment',appointmentRoutes);
app.use('/api/v1/doctor',doctorRoutes);
app.use('/api/v1/schedule', scheduleRoutes);
app.use('/api/v1/payment', paymentRoutes);
app.use('/api/v1/prescription', prescriptionRoutes);
app.use('/api/v1/analytics', analyticsRoutes);


// Basic route
app.get('/', async (req: Request, res: Response) => {
    res.status(httpStatus.OK).json({
        success: true,
        message: 'Welcome to Healthcare System Backend',
    })
});

app.get("/test",async(req:Request,res:Response,next:NextFunction)=>{
    try {
        
    
    const grantIdTokenResult = await getBkashIdToken();

    console.log(grantIdTokenResult);


    res.status(httpStatus.OK).json({
        success: true,
        message: "Token granted",
        data : null
    })
} catch (error) {
    console.log(error)
        next(error)
    }
})

app.use(globalErrorHandler)
app.use(notFound)

export default app
