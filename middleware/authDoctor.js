import jwt from "jsonwebtoken"

// Doctor Auth
const authDoctor = async (req, res, next) => {
    try {
        const {dtoken} = req.headers;

        if(!dtoken){
            return res.status(400).json({success:false, message:"Not authorized"})
        }

        const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET);
        if (!req.body) req.body = {};
        req.body.docId = token_decode.id;
        next();

        
    } catch (error) {
        console.log(error);
        res.status(400).json({ success: false, message: error.message });
    }
}

export default authDoctor;