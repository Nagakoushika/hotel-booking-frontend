// import User from "../models/User.js";
// import { Webhook } from "svix";

// const clerkWebhooks=async(req,res)=>{
    
//     try {
//         //create a svix instance with clerk webhook secret
//         const whook=new Webhook(process.env.CLERK_WEBHOOK_SECRET)

//         //getting headers
//         const headers={
//             "svix-id":req.headers["svix-id"],
//             "svix-timestamp":req.headers["svix-timestamp"],
//             "svix-signature":req.headers["svix-signature"],
//         };

//         //verifying headers
//         await whook.verify(JSON.stringify(req.body), headers)


//         //getting data from request body
//         const {data, type} = req.body;

//         const userData={
//             _id:data.id,
//             email:data.email_addresses[0].email_address,
//             username:data.first_name+" "+data.last_name,
//             image:data.image_url,
//         }

//         //switch cases for diffeent events
//         switch(type){
//             case "user.created":{
//                 await User.create(userData);
//                 break;
//             }
//             case "user.updated":{
//                 await User.findByIdAndUpdate(data.id,userData);
//                 break;
//             }
//             case "user.deleted":{
//                 await User.findByIdAndDelete(data.id);
//                 break;
//             }
//             default:
//                 break;
        
//         }

//         res.json({success:true,message:"Webhook Recieved"})

//     } catch (error) {
//         console.log(error.message);
//         res.json({success:false,message:error.message});
        
//     }
// }

// export default clerkWebhooks;




import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
    try {
        // Create Svix instance
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

        // Get webhook headers
        const headers = {
            "svix-id": req.headers["svix-id"],
            "svix-timestamp": req.headers["svix-timestamp"],
            "svix-signature": req.headers["svix-signature"],
        };

        // Convert Buffer into string
        const payload = req.body.toString("utf8");

        // Verify webhook
        await whook.verify(payload, headers);

        // Get data from request body
        const { data, type } = JSON.parse(payload);

        const userData = {
            _id: data.id,
            email: data.email_addresses[0].email_address,
            username: data.first_name + " " + data.last_name,
            image: data.image_url,
            recentSearchedCities: [],
        };

        // Handle different webhook events
        switch (type) {
            case "user.created": {
                await User.create(userData);
                console.log("User created in MongoDB:", data.id);
                break;
            }

            case "user.updated": {
                await User.findByIdAndUpdate(data.id, userData);
                break;
            }

            case "user.deleted": {
                await User.findByIdAndDelete(data.id);
                break;
            }

            default:
                break;
        }

        res.json({
            success: true,
            message: "Webhook Received",
        });

    } catch (error) {
        console.log("Webhook Error:", error.message);

        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export default clerkWebhooks;
