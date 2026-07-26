import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs";
import {connect} from "@/dbConfig/database"
import User from "@/models/userModel";

export const authOptions:NextAuthOptions = {
    providers:[
        CredentialsProvider(
            {
                id: "credentials",
                name: "credentials",
                credentials:{
                    email: { label: "Email", type: "text" },
                    password: { label: "Password", type: "password" },
                    ip: { label: "IP", type: "text" },
                    isRemember: { label: "Remember", type: "text" },
                },
                async authorize(credentials):Promise<any>{
                    await connect()
                    if (!credentials?.email || !credentials?.password) return null;

                    try {
                     
                        const user = await User.findOne({
                            email:credentials.email
                        })

                        if(!user){
                            throw new Error("no User found with this email")
                        }

                        if(!user?.isVerified){
                            throw new Error("no User found with this email")
                        }

                        const isPasswordCorrect = await bcrypt.compare(credentials.password,user.password)

                        if(isPasswordCorrect){
                            return user;
                        }else{
                            throw new Error("Incorrect password");
                        }
                        
                    } catch (error:any) {
                        throw new Error(error)
                    }

                }
              
            }
        )
    ],
    callbacks:{
        async session({ session, token }) {
            if(token){
                session.user._id = token._id;
                session.user.isVerified = token.isVerified as boolean;
                session.user.username = token.username as string;

            }
            return session
          },
          async jwt({ token, user}) {
             if(user){
                token._id = user._id?.toString();
                token.isVerified = user.isVerified;
                token.username = user.username;
             }
            return token
          }
    },
    pages:{
        signIn:"/signin"
    },
    session: { strategy: "jwt", maxAge: 2 * 60 * 60 },
    secret:process.env.BETTER_AUTH_SECRET
}