import User from "@/models/userModel";
import nodemailer from "nodemailer"
import bcrypt from "bcryptjs";



export const sendEmail = async ({email,mailType,userId}:{
    email:string,
    mailType:"VERIFY" |"RESET",
    userId:string
})=>{
      try {

    //TODO:configure mail for usage

    const token = bcrypt.hash(userId.toString(),10)

    if(mailType==="VERIFY"){
          await User.findByIdAndUpdate(userId,{
            verifyToken:token,
            verifyTokenExpiry:Date.now()+3600000
          })
    }else if(mailType==="RESET"){
        await User.findByIdAndUpdate(userId,{
            forgotPasswordToken:token,
            forgotPasswordTokenExpiry:Date.now()+3600000
          })
    }

        const transporter = nodemailer.createTransport({
            host: "smtp.example.com",
            port: 587,
            secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          });


        const mailOptions = {
            from: 'prinshusdework@gmail.com', // sender address
            to: email, // list of recipients
            subject: mailType==="VERIFY"?"Verify your email":"Reset your password",
            html: "<b>Hello world?</b>", // HTML body
          }


          const emailResponse = await transporter.sendMail(mailOptions)

          return emailResponse;

      } catch (error:any) {
         throw new Error(error.message)
      }
}