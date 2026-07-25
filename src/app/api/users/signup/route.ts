import {connect} from "@/dbConfig/database"
import User from "@/models/userModel"
import { NextRequest,NextResponse} from "next/server"
import bcrypt from "bcryptjs";
import { sendEmail } from "@/utils/mailer";


//Need to connect with DB every time when making db request 

connect()

//localhost:3000/api/users/signup
export async function POST(request:NextRequest){
   try {

    const reqBody = await request.json()

    const {name,username,email,password} = reqBody;

    console.log(reqBody)

    const user = await User.findOne({email})

    if(user){
        return NextResponse.json(
            {error:"User already exists"},
            {status:400}
        )
    }

    const salt =await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);

    const newUser = new User({
        name,
        username,
        email,
        password:hashedPassword
    })

    const savedUser = await newUser.save()

    console.log("savedUser",savedUser)

    //send verification email

    await sendEmail({email,mailType:"VERIFY",userId:savedUser._id})

    return NextResponse.json({
        message:"User Registered Successfully",
        success:true,
        savedUser
    })


    
   } catch (error:any) {
      return NextResponse.json(
        {error:error.message},
        {status:500}
      )
   }
}