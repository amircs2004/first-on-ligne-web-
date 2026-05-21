const addition = (req ,res)=>{
try {
    const {x , y } = req.params
if (x === undefined || y === undefined) {
            return res.status(400).json({ error: "Please provide both num1 and num2 in the request body." });
        }

        const result = Number(x) + Number(y);
    return res.json({ success: true, result: result });    
} catch (error) {
    return res.status(500).json({ error: "Something went wrong inside the controller." });
}
}
const division = (req , res)=>{
   try {
    const {x , y} = req.params 
    if (x === undefined || y === undefined) {
        return res.status(400).json({ error: "Please provide both num1 and num2 in the request body." });
    }
    const result = Number(x) / Number(y)
    return res.json({
        success : true , 
        data : result
    })
   } catch (error) {
    return res.status(500).json({ error: "Something went wrong inside the controller." });
   }
}
const multiplication = (req , res)=>{
  try {
    const {x , y } = req.params 
      if (x === undefined || y === undefined) {
        return res.status(400).json({ error: "Please provide both num1 and num2 in the request body." });
    }

    const result = Number(x) * Number(y)
    return res.json({
        success : true , 
        data : result
    })
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong inside the controller." });
  }

}
const substract = (req , res)=>{
try {
    const {x , y} = req.params 
      if (x === undefined || y === undefined) {
        return res.status(400).json({ error: "Please provide both num1 and num2 in the request body." });
    }

    const result = Number(x) - Number(y)
    return res.json({
        success : true , 
        data : result
    })

} catch (error) {
    return res.status(500).json({ error: "Something went wrong inside the controller." });
}
}

const expo = (req, res) => {
   try {
    const { x } = req.params; 
    
    const power = Number(x);

    // Better check: Make sure it's actually a valid number!
    if (isNaN(power)) {
        return res.status(400).json({ error: "Please provide a valid number in the URL. Example: /api/exp/2" });
    }

    const result = Math.exp(power);

    return res.json({
        success: true, 
        data: result
    });
   } catch (error) {
    return res.status(500).json({ error: "Something went wrong inside the controller." });      
   }
}
module.exports = {
    addition,
    division , 
    multiplication ,
    substract , 
    expo 
};