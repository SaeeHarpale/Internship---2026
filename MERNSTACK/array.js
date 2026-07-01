/*arr=[10,20,30,40];
arr.forEach((a) =>
     { 

        if(a%2==0)
        {
           console.log(a); 
        }

    
})*/
//map
let arr=[1,2];
let newarr=arr.map(val=>val*3)
//console.log(arr);
console.log(newarr);
//filter
let oddarr=newarr.filter(val=>val%2!=0)
console.log(oddarr);
//reduce
let mul=oddarr.reduce((c,n)=>{
  return c+n;
})
console.log(mul);
