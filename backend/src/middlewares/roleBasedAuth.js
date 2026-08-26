const roleBaseAuth=(role)=>(req,res,next)=>{

  if (!req.user || !req.user.roles) {
    return res.status(401).send("Unauthorized");
  }

if(req.user.roles.includes(role)) return next();

res.status(403).send("Access Denied");



}
export default roleBaseAuth;