import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    limit:5,
    message:{

    message:"Too many requests from this IP, please try again after 15 minutes"
    },
    standardHeaders:true,
    legacyHeaders:false
});

export default aiLimiter;