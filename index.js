const express = require('express');
const app = express();
const PORT = 3000;
const morgan = require('morgan');
const dotenv = require('dotenv')

app.use(express.json())
app.use(morgan('dev'))
dotenv.config()


app.use((req, res, next) => {
    console.log("middleware chala");
    req.reqTime = new Date().toISOString()
    next()
    
});
app.use(morgan('dev'));
app.use(express.json())



let cars = [
  { id: 1, brand: "Toyota", model: "Camry", price: 25000 },
  { id: 2, brand: "Honda", model: "Civic", price: 20000 },
  { id: 3, brand: "BMW", model: "X5", price: 60000 },
  { id: 4, brand: "Mercedes", model: "C-Class", price: 55000 },
  { id: 5, brand: "Audi", model: "A4", price: 50000 },

];



const deletecar = (req , res) => {
    const deletecardataid = req.body.id
    console.log(deletecardataid);

    if (deletecardataid) {
        const deletedcar = cars.filter((user) => cars.id !== deletecardataid);
        if (deletedcar) {
            cars = [deletedcar]
            console.log("updated cars",cars);
        }
        res.send("car deleted succesfully")
        
    }else {
        res.status(404).send({
            "status":"false",
            "message":"car Havent Deleted"
        })
    }
}






const cardata = (req,res)=>{

    const cardata =req.body
    cars.push(cardata)
    res.status(200).json({
        status:"success",
        data:cars
    })
}

app.post("/api/cardata",(req,res) =>{
cardata(req,res)
})


app.delete("/api/cardata/:carname",(req,res) =>{
    deletecar(req,res)
})


app.put("/api/cardata/:carname",(req,res) =>{
    const {carname} =req.params
    const updatedcardata = req.body

cars = cars.map((car)=>{
    const findUser = cars.find((car) => car.brand == carname)  
    if (findUser) {
        car = updatedcardata
    }
    return car
})
res.status(200).send("successfully updated car data")
})







    




 







app.get("/cars" , (req,res) => {
res.send(cars)
})




app.get("/", (req , res) => {
  res.send(cars)
});


app.listen(200, () => {
    console.log(`Server is listening at http://localhost:${200}`);
});