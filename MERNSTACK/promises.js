function bookride(auto)
{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{reject("soory,ride is cancel")},40000)
    })
}
bookride("auto").then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
})
console.log(".......just wait for few min....... ")