const express=require('express');
const app=express();
const db=require('./db');
app.use(express.json());

// Register 

app.post('/register/teachers',(req, res) => {
    const { name, email, password} = req.body;

    const sqlQ = "INSERT INTO teachers(name,email,password) VALUES(?,?,?)";

    db.query(sqlQ, [name, email,password], (error, result) => {
        if (error) {
            return res.status(500).json({
                message: "Server Internal Error",
                error: error
            });
        }
        res.status(201).json({
            message: "teachers Register Successfully"
        });
    });
});

// Get All 

app.get('/AllTeachers',(request,response)=>{
   
    const sqlQ="SELECT * FROM teachers";
    db.query(sqlQ,(error,results)=>{
        if(error){
           return response.json({
                message:"Errors: "+error
            })
        }
       return response.json({
            message:"All teachers Fetched",
            results
        })
    })
    
})

//Update 

app.put('/updateteacher/:id', (request, response) => {
    const tId = parseInt(request.params.id);
    const { name, email, password } = request.body;

    const sqlQ = "UPDATE teachers SET name=?, email=?, password=? WHERE id=?";
    db.query(sqlQ, [name, email, password, tId], (error, result) => {

        if (error) {
            return response.status(500).json({
                message: "Server Internal Error"
            });
        }
        if (result.affectedRows === 0) {
            return response.status(404).json({
                message: "User Not Found"
            });
        }
        return response.status(200).json({
            message: "teacher Updated Successfully",
            teacher: { tId, name, email, password}
        });
    });
});

//Delate 

app.delete('/deleteteacher/id/:id',(request,respnse)=>{
const tId=parseInt(request.params.id);
const sqlQ="DELETE FROM teachers WHERE id=?";

db.query(sqlQ,[tId],(error,result)=>{
   if(error){
            response.status(500).json({message:"Server internal Errors:"+error})
        }
        if(result.affectedRows===0){
   respnse.status(404).json({
        message:"teacher Not Found"
    }) 
        }
        else{     
 respnse.status(201).json({
        message:"teacher Deleted Successfully",
        tId
    }) 
        }
})
})

app.listen(5000, () => {
    console.log("5000 Server is Running...")
})