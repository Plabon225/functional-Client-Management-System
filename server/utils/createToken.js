import jwt from 'jsonwebtoken'
import {REQUEST_TIME} from "../config/config.js";

const createToken = (data)=>{
    const JWT_KEY = process.env.JWT_KEY;
    let payload = {exp: Math.floor(Date.now() / 1000) + REQUEST_TIME, data: data}
    return jwt.sign(payload,JWT_KEY);
}
export default createToken;