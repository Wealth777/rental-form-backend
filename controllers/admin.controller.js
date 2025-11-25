const admin = require('../model/admin.model')
const bcrypt = require('bcrypt')
const saitRound = 10
const jwt = require('jsonwebtoken')

exports.registerAdmin = async (req, res) => {
    try {
        const { firstName, lastName, userName, email, password } = req.body

        const existing = await admin.findOne({ email })
        if (existing) {
            return res.status(400).json({ message: 'Admin with this email already exists' })
        }

        const hashPassword = await bcrypt.hash(password, saitRound)

        const newAdmin = new admin({
            firstName,
            lastName,
            userName,
            email,
            password: hashPassword
        })

        await newAdmin.save()

        res.status(200).json({ success: true, message: 'Admin created successfully' })
    } catch (err) {
        res.status(500).send('Internal server error: ' + err.message)
    }
}

exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body

    try {
        const logadmin = await admin.findOne({ email })
        if (!logadmin) {
            return res.status(400).send('Invalid credentials')
        }

        const match = await bcrypt.compare(password, logadmin.password)
        if (!match) {
            return res.status(400).send('Invalid credentials')
        }

        const token = jwt.sign(
            { id: logadmin.id, email: logadmin.email },
            process.env.jwt_secretkey,
            { expiresIn: '2h' }
        )

        res.status(200).json({
            success: true,
            message: 'Admin logged in',
            token,
            admin: {
                userName: logadmin.userName,
                email: logadmin.email
            }
        })
    } catch (err) {
        res.status(500).send('Internal server error: ' + err.message)
    }
}

exports.logoutAdmin = (req, res) => {
    try {
        res.status(200).json({ success: true, message: 'Admin logged out successfully' })
    } catch (err) {
        res.status(500).send('Error during logout: ' + err.message)
    }
}
