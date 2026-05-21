const sayHi = (req , res) =>{
 try {
     const {name} = req.params 
   if (!name) {
     return  res.status(400).json({ error: "Name parameter is required" });
     }
   res.send(`Salut ${name} ! La mise à jour en direct fonctionne`);
     
 } catch (error) {
    res.status(500).json({ error: "An error occurred while processing the request" });
 }
}

const sayBye = (req , res) =>{
try {
    const {name} = req.params 
    if (!name) {
     return  res.status(400).json({ error: "Name parameter is required" });
     }
    res.send(`Au revoir ${name} ! La mise à jour en direct fonctionne`); 
} catch (error) {
     res.status(500).json({ error: "An error occurred while processing the request" }); 
}
}
module.exports = {
    sayHi , 
    sayBye
}