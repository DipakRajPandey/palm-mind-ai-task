import jwt from "../utils/jwt.js"
import authService from "../services/authService.js"
const  register=async(req,res)=>{
    console.log("register controller")
    try {
        const user=await authService.register(req.body)
        const token=jwt.createToken(user)
        res.cookie("authCookie",token,{maxAge:86400*1000 });
        res.json(...user,token)
    } catch (error) {
            res.status(error.status || 400).send(error.message);

        
    }

}

const login =async (req,res)=>{
    const input=req.body
    try {
        const user = await authService.login(input);

    const token = jwt.createToken(user);
    
    res.cookie("authCookie", token, {
      maxAge: 86400 * 1000,
    });

    res.json({ ...user, token })
        
    } catch (error) {
        res.status(error.status||400).send(error.message)
        
    }
}
export default{register,login}