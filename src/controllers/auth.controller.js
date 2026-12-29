const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.service")

async function userRegisterController(req, res){
    const {email, password, name} = req.body

    const  isExist = await userModel.findOne({
        email:email
    })

    if(isExist) {
        return res.status(422).json({
            message:"User already exist with email",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email, password, name
    })

    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET_KEY, {expiresIn: "3 days"})

    res.cookie("token", token)

    res.status(201).json({
        user: {
            id: user._id,
            email: user.email,
            name: user.name
        },
        message:" User successfully registered"
    })

    await emailService.sendRegistrationEmail(user.email, user.name)

}

async function userLoginController(req, res){

    const {email, password} = req.body

    const  user = await userModel.findOne({
        email:email
    }).select("+password")

    if(!user) {
        return res.status(401).json({
            message:"Invalid email ",
            status: "failed"
        })
    }

    const isMatch = await user.comparePassword(password)

    if(!isMatch) {
        return res.status(401).json({
            message:"Invalid password",
            status: "failed"
        })
    }

    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET_KEY, {expiresIn: "3 days"})

    res.cookie("token", token)

    res.status(200).json({
        user: {
            id: user._id, 
            email: user.email,
            name: user.name
        },
        message:" User successfully logged in"
    })
}

module.exports = { userRegisterController, userLoginController}