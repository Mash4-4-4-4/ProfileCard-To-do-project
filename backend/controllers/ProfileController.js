import fs from "fs/promises"//to read,write,update ... files
export const getProfile=async (req,res)=>
{
    try {
    const data=await fs.readFile("./data/profile.json","utf-8");
    const profile=JSON.parse(data);
    console.log(profile);
    res.json(profile);
    } catch (error) 
    {
      console.log(error);
      
      res.status(500).json({message:"something went wrong"});
    }
}

export const updateProfile=async(req,res)=>
{
    try {
        await fs.writeFile(
            "./data/profile.json",
            JSON.stringify(req.body,null,2)
        );
        res.json(
            {
                message:"profile updated"
            }
        )
    } catch (error) 
    {
     res.status(500).json({message:error.message});   
    }
}