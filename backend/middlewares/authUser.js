import jwt from 'jsonwebtoken'
import 'dotenv/config'

//  user authentication middleware
const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again"
      })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.id
    next()
  } catch (error) {
    return res.json({
      success: false,
      message: "Authentication failed"
    })
  }
}

export default authUser