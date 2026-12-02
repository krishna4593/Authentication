import User from "../modules/user.model.js"
import bcrypt from "bcryptjs"

import { generateAccessToken, generateRefreshToken } from "../utils/auth.util.js"



export async function registerController(req, res){
    const {name, email, password}= req.body
    const isEmailExist= await User.findOne({email})
    if(isEmailExist){
        return res.status(400).json({message: "User already exists"})
    }
    const hashedPassword= await bcrypt.hash(password, 10)
    const user= await User.create({name, email, password: hashedPassword})
    const accessToken =  generateAccessToken(user)
    const refreshToken= generateRefreshToken(user)
    user.refreshToken= refreshToken
    await user.save()
    res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: true })

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        accessToken,
        data:{
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        }
    })


}

export async function loginController (req, res){
    const {email, password}= req.body
    const user= await User.findOne({email})
    if(!user){
        return res.status(401).json({ message: "Invalid email or password" })
    }

    const isPasswordValid= await bcrypt.compare(password, user.password)
    if(!isPasswordValid){
       return res.status(401).json({ message: "Invalid email or password" })
    }

    const accessToken =  generateAccessToken(user)
    const refreshToken= generateRefreshToken(user)
    user.refreshToken= refreshToken
    await user.save()
    res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: true })

    res.status(200).json({
        success: true,
        message: "User logged in successfully",
        accessToken,
        data:{
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        }
    })
}

export async function refreshTokenController(req, res){
    const refreshToken= req.cookies.refreshToken
    if(!refreshToken){
        return res.status(401).json({ message: "Refresh token not found" })
    }

    const user= await User.findOne({refreshToken})
    if(!user){
        return res.status(401).json({ message: "Invalid refresh token" })
    }

    const newAccessToken = generateAccessToken(user)
    const newRefreshToken= generateRefreshToken(user)
    user.refreshToken= newRefreshToken
    await user.save()
    res.cookie("refreshToken", newRefreshToken, { httpOnly: true, secure: true })

    res.status(200).json({
        success: true,
        message: "Access token refreshed successfully",
        accessToken: newAccessToken
    })
}

export async function getMeController(req, res){
    const {id} = req.user
    const user= await User.findById(id).select("-password -refreshToken")
    if(!user){
        return res.status(404).json({ message: "User not found" })
    }

    res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data:{
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        }
    })

}



export async function logoutController(req, res) {
    try {
        const refreshToken = req.cookies.refreshToken

        if (refreshToken) {
            await User.updateOne(
                { refreshToken },
                { $unset: { refreshToken: "" } }
            )
        }

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        })

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ message: "Internal server error" })
    }
}