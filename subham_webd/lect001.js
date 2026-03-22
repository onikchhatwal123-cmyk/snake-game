// let display=(a,b)=>a+b
// let ans =display(2,3)

// console.log(ans);

// let arr=[1,20,300,4000,"joy",false,()=>{},89,0];
// arr[4]="onik"




// for of loop = for elements

// for(let i of arr){
//     console.log(i);
// }




// for in loop = for index

// for(let v in arr){
//     console.log(v,arr[v]);
// }



// // push pop are used to add or
// //  remove elements in the last of the arr

// arr.push(66);
// arr.pop();




// // unshift and shift is used to add or 
// // remove elements from the first of the array

// let n = arr.length
// console.log(n);




// let arr=[23,34,45,56,99,88,77,66,55];
// console.log(arr);
// let ans=arr.slice(1,3);
// console.log(ans);


// arr.splice(1,2,22,44,33);
// console.log(arr);


// let onik = {
//     fname:"onik chhatwal",
//     age:19,
//     dist:"jagadhri",
//     " ":"empty space",
//     "":"no sign",
//     ".":"only dot",
//     "last name": "last name"

// }
// console.log(onik);
// console.log(onik["last name"]);
// console.log(onik["."]);

// onik.age=20;
// console.log(onik);

// Q1
// console.log(add(10, 20));

// var add = function(a, b) {
//   return a + b;
// };


// // Q2
// let student = {
//     fname : "onik chhatwal",
//     age :19,
//     dist : "jagadhri",
//     state : "harayana",
//     city : "yamuna nagar",
//     isPass : true,
//     " " : "space",
//     "" : "empty"
// }

// let {fname,age,state,city,dist:district,college="mirai"}=student;
// console.log(fname);
// console.log(age);
// console.log(district);
// console.log(college);




// console.log(student["fname"]);

// for(let key in student){
//     console.log(key);
    
// }
// let arr = [90,67,56,47,99,12];
// for(let val of arr){
//     console.log(val);
    
// }
// for(let i in arr){
//     console.log(i);
    
// }

// // Q3
// let arr = [];
// arr.push(23,78,89);
// arr.pop();
// arr.unshift(99)
// arr.shift()
// console.log(arr);

// // Q4
// let nums = [10, 20, 30, 40, 50];
// let slice = nums.slice(1,3);
// console.log(slice);
// nums.splice(2,1);
// console.log(nums);

// for(let key in student){
//     console.log(key,student[key]);
    
// }

// let aru = [1,2,3];
// aru.name = "vikas";
 
// console.log(aru);
// for(let i in aru){
//     console.log(i,aru[i]);
    
// }


// console.log(test());

// var test = function () {
//   return "Hello";
// };


// let fname="onik";
// let age = 19;
// let college = "HiTech";

// let student={
//     fname,
//     age,
//     college
// };
// console.log(student);

// function display(){
//     let fname="vikas patel";
//     let dist="azamgarh";
   
//     return {
//         fname,dist
//     }

// }

// let ans = display();
// console.log(ans);

// function bank(){
//     let balance = 0;

//     let deposite=(amount)=>{
//         balance+=amount;
//     }

//     let withdraw=(amount)=>{
//         balance-=amount;
//     }

//     let getBalance=(amount)=>{
//         console.log(balance);
        
//     }
//     return {deposite,withdraw,getBalance}
// }
// console.log(bank);

// let shreya = bank();
// shreya.deposite(1000);
// shreya.getBalance();

// let onik=bank();
// onik.deposite(2000);
// onik.withdraw(500);
// onik.getBalance();



// function amazon_cart(){
//     let arr=[];


//     let addItem=(item)=>{
// //       arr.push(item);
// //     }


// //     let removeItem=(item)=>{
// //         arr.pop();
// //     }


// //     let myCart=(item)=>{
// //       console.log(arr);
      
// //     }

    
// //     return{addItem,removeItem,myCart}
// // }

// // let onik= amazon_cart();
// // onik.addItem("fruits");
// // onik.addItem("vegetable");
// // onik.addItem("extra items");
// // onik.removeItem()
// // onik.myCart()



// // let cart=["redtape","adidas","puma","kuma"];
// // let element = "puma";

// // let idx=cart.indexOf(element);
// // console.log(idx);

// // cart.splice(idx,1);
// // console.log(cart);

// // // clear cart
// // cart=[];
// // console.log(cart);


// // // let mirai_marks=[12,23,34,45,56];
// // // let aktu_marks=[78,67,89,90];


// // // // spread operator
// // // let allMarks=[...mirai_marks, ...aktu_marks,1000,2000,3000];
// // // console.log(allMarks);


// // // // rest operator
// // // it copies the value and gives it
// // // function display(...arr){
// // //     console.log(arr);
    
// // // // }

// // // // display(12,3,4,5,6,7,8,8);

// // // let fname = "harsh"
// // // let nature = "bhadwa";
// // // let kushagr = 90;

// // // console.log(`the person ${fname} is ${nature} leetcode ques is ${kushagr}`);


// // function creatCart(){
// //     let arr=[];


// //     let addItem=(item)=>{
// //         arr.push(item);
// //     }

// //     let removeItem=(item)=>{
// //         arr.pop(item);
// //     }

// //     let getcart=(item)=>{
// //         console.log(arr);
        
// //     }

// //     let clear=(item)=>{
// //        arr=[];
// //     }

// //     return{addItem,removeItem,getcart,clear}

// // }

// // let onik = creatCart();
// // onik.addItem("tooth brush");
// // onik.addItem("tooth paste");
// // onik.addItem("tooth brush holder");
// // onik.removeItem();
// // onik.getcart();


// // let harsh=creatCart();
// // harsh.addItem("shoes");
// // harsh.addItem("shirt");
// // harsh.addItem("spray");
// // harsh.clear();
// // harsh.getcart();


// function creatUserSession(user){
//     let status = false;
    


//     let login=()=>{
//         status = true;
//     }

//     let logout=()=>{
//         status = false;
//     }

//     let isLoggedIn=()=>{
//         console.log(status);
        
//     }
      
//     let getUser=()=>{
//         console.log(user);
        
//     }

//     return{login,logout,isLoggedIn,getUser}
// }

// let mirai = creatUserSession();
// mirai.login();
// mirai.isLoggedIn();
// // mirai.getUser();





// let arr=[23,34,45];
// let brr =[...arr];
// console.log(arr===brr);
// console.log(arr==brr);


// let arr=[1,2,3,4,5,6,7,8,9];
// // function when passed as an argument serves as an callback
// // map has one argument = callback
// // map which has argument callback has 3 argument


// // let ans=arr.map((element,index,array)=>{
// // console.log(element*element,index,array);
// // console.log("hi");
// // console.log(index);


// // // return element*3
// // // })

// // // console.log(ans);


// // // filter ka jo callback hota hai uska return type bool hota
// // // filter ka return arr hota
// // let ans=arr.filter((element,index,array)=>{
// //     console.log(element,index,arr);
    
// //    if(element>=5){
// //     return element;
// //    }else{
// //     return ; //actually it return undefined but serves as false hence not printed in ans
// //    }
// // })
// // console.log(ans);



// // let arr=[23,34,45,56,67,78,89];
// // arr.forEach((ele,idx,array)=>{
// //     console.log(ele,idx,array);
    
// // })

// // arr.sort((a,b)=>b-a);//lexo//dec

// // console.log(arr);



// // arr=[2,3,4,9,19,120];
// // // acc works as an itrator for values like sum =0

// // let ans = arr.reduce((acc,element,idx,array)=>{
// //      if(acc<element){
// //      acc=element
// //      }
// //      return acc;
// // },0)

// // console.log(ans);



// // memo
// function fact(n){
//      if(n<1)
//           return 1;
//      return n*fact(n-1);
// }

// // let ans=fact(10);
// // console.log(ans);

// // let ans1=fact(10);

// let sum=(n)=>{
//      sum=0;
//      for(let i=1;i<=n;i++){
//       sum+=i;
//      }
//      return sum;
// }

// function memo(fn){

//      return function(n){
//        let cache={};
//      if(cache[n]){
//           return cache[n]; //direct result from cache
//      }
//      else{
//           cache[n]=fn(n); //calculate and store in cache then
//           return cache[n];
//      }
    
// }
    
// }

// // let x = memo(sum);
// // console.log(x(5)); //miss hiting
// // console.log(x(5)); //direct result

// let fibo=(n)=>{
//     if(n==1 || n==0){
//      return n;
//     }
    
//      return fibo(n-1)+fibo(n-2);
    
// }


// let c = memo(fibo);
// console.log(c(5));




// function add(a,b,c){
//      return a+b+c;
// }
// let onik=add(1,2,3);
// console.log(onik);

// // currying function

// // function sum(a){
// //   return function(b){
//      return a+b;
//   }
// }

// let ans = sum(3);
// console.log(ans);

// console.log(ans(4));

// conso(le.log(sum(8)(9));




// let add=(num)=>{
//      if(!num){
//           return 0;
//      }else{
//           return function helper(v){
//                if(!v){
//                     return num;
//                }
//                num+=v;
//                return helper;
//           }
//      }
// }

// console.log(add(2)(6)());


// let d = new Date();
// console.log(d);

// console.log(d.getDay());
// console.log(d.getTime());
// console.log(d.getSeconds());
// console.log(d.getMinutes());


// asychronous function

// // let t1=new Date();
// // t1=t1.getSeconds();

// // while(new Date().getSeconds()<t1+2){
// //      console.log("maggi banana start");
// //      console.log("wait 2 second");
     
     
// // }

// // console.log("maggi ban gai , kha lo");




// // event loop puts the delayed statement in task Q
// // the statements are executed in exection phase which do not need time
// // the statements which does need time event loops puts the statement in task Q
// // main thread executes exactly on a particular time but not on another time
// // first prints the normal statements and then the asynchronous function


// // // console.log("starting..");

// // setTimeout(()=>{
// //      console.log("hi");
// //      console.log("by");
     
     

// // },3000)

// // // console.log("ending....");
  

// // // // always in task Q

// // // let id1=setInterval(()=>{
     
// // //  console.log("score ..");
 
// // // },2000)

// // // clearInterval(id1);
// // // let id2=setTimeout(()=>{
// // //      console.log("2nd one");
     
// // // },2000);
// // // console.log(id1);
// // // console.log(id2);




// // // console.log("start");


// // // const id = setInterval(()=>{
// // // console.log("interval");

// // // },1000)
// // // setTimeout(()=>{
// // //      clearInterval(id)
// // // },5000)

// // // console.log("end");



// // function validate(email,cb){
// //     console.log("email uploaded");
    
// //      let gmailcheck;
// //      setTimeout(()=>{
// //      let gmailurl=`https://gmailweb/services${email}`;
// //       console.log("email verified");
// //        cb(gmailcheck,emailSent);
// //      },2500)
    
// // // }

// // // function userCreated(gmailurl,cb){
// // //     console.log("user is being created");
// // //     setTimeout(()=>{
// // //         console.log("user name has being created");
// // //         const emailsenturl=email+"/userCreated";
// // //         cb(emailsenturl);
// // //     },3000)
    
// // // }

// // // function emailSent(emailsenturl){
// // //     console.log("email sent to the user");
// // //     setTimeout(()=>{
     
// // //     },4500)
    
// // // }



// // function PlaceOrder(productId,cb) {
// //     console.log("Placing order...");
// //     setTimeout(() => {
// //         let order = { id: productId, status: "placed" };
// //         cb(order,ShipOrder)
// //     }, 1000);
// // }

// // function ProcessPayment(order,cb) {
// //     console.log("Processing payment...");
// //     setTimeout(() => {
// //         order.status = "paid";
// //         order.transactionId = "TXN" + Date.now();
// //         cb(order)
// //     }, 2000);
// // }

// // function ShipOrder(order) {
// //     console.log("Shipping order...");
// //     setTimeout(() => {
// //         order.status = "shipped";
// //         order.trackingId = "TRACK" + Math.random().toString(36).substr(2, 9);
// //         console.log("order shipped successfully",order);
        
// //     }, 1500);
// // }

// // PlaceOrder(2067,ProcessPayment);
// // pass the required paramaeter in function and write the calling of functions such that it will run synchronously


// // function FetchEmail(emailId,cb) {
// //     console.log("Fetching email...");
// //     setTimeout(() => {
// //         let email = { id: emailId, content: "Hello World" };
// //         cb(email,MoveToInbox);
// //     }, 1000);
// // }

// // function ScanForVirus(email,cb) {
// //     console.log("Scanning for virus...");
// //     setTimeout(() => {
// //         email.scanned = true;
// //         cb(email);
// //     }, 1500);
// // }

// // function MoveToInbox() {
// //     console.log("Moving to inbox...");
// //     setTimeout(() => {
// //         email.location = "inbox";
// //         console.log("email sent successfully",email);
        
// //     }, 1000);
// // }

// // FetchEmail("onikchhatwal.123",ScanForVirus)

// // pass the required paramaeter in function and write the calling of functions such that it will run synchronously



// const mypromises=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//      let num=Math.random()*10;
//      if(num<5){
//         resolve(num);
//      }else{
//         reject(num);
//      }
//     },2000)
// })

// mypromises.then((response)=>{
// console.log(`promise fullfilled ${response}`);

// }).catch((err)=>{
//     console.log(`promise rejected ${err}`);
    
// // })







// const p2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("p2 resolved");
//     },100)
// })


// const p3 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("p3 resolved");
//     },90)
// })


// const p4 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("p4 resolved");
//     },130)
// })

// // const results= Promise.all([p2,p3,p4])
// // // results.then((Response)=>{console.log(Response)}).catch((err)=>{console.log(err)})



// // when we use {promise all} then if any of the promises gets rejected then it only gives u the rejected promises
// // it will run all the promises parallelly and store all the thier resolve in an array.
// // // it will return a new priomise 


// // const results = Promise.any([p2,p3,p4]);
// // results.then((resolve)=>{console.log(resolve)})

// // gives the first resolved promise



// // const result2 = Promise.race([p2,p3,p4]);
// // result2.then((response)=>{console.log(response);
// // })

// // returns that promise which takes less time than others


// // ques 1

// const p1=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve('2 sec passed')
//     },2000)
// })


// const p2=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve('1 sec passed')
//     },1000)
// })

// console.log("start");
// async function fun(){
//     console.log("async start");
//     const response = await p1;
//     console.log(response);
//     const responses = await p2;
//     console.log(responses);
//     console.log("async end"); 
// }

// fun()

// console.log("end");



// we can use asynchronous funct globaly using script type module


// api calling -> to send request to servers.
async function getPosts(){
   let response = await fetch("https://jsonplaceholder.typicode.com/posts");
  //  console.log(response);
   const data = await response.json();
   console.log(data);
   
}

getPosts();
// alternate method
fetch("https://jsonplaceholder.typicode.com/posts").then((response)=>{
  response.json().then((data)=>{
    console.log(data);
    
  })
})

// const some = document.querySelector(".cl1")
// const som = document.querySelectorAll(".cl1")
console.log(some.innerText);
console.log(some.innerHTML);
console.log(some.innerContent);



