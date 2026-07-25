import User from "@/models/userModel";
import nodemailer from "nodemailer"
import bcrypt from "bcryptjs";





export const sendEmail = async ({email,mailType,userId}:{
    email:string,
    mailType:"VERIFY" |"RESET",
    userId:string
})=>{
      try {

        const path = mailType === "VERIFY" ? "verifyemail" : "resetpassword";

    //TODO:configure mail for usage

    const token = await bcrypt.hash(userId.toString(),10)

    const actionText =
  mailType === "VERIFY" ? "verify your email" : "reset your password";
const link = `${process.env.DOMAIN}/${path}?token=${token}`;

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
            host: "sandbox.smtp.mailtrap.io",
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
            html: `<p>Click <a href="${link}">here</a> to ${actionText}
            or copy and paste the link below in your browser.<br>
            ${link}
            </p>`, // HTML body
          }


          const emailResponse = await transporter.sendMail(mailOptions)

          return emailResponse;

      } catch (error:any) {
         throw new Error(error.message)
      }
}