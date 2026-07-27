

let age = 25;

if(age >= 18){
    console.log("You are old enough to enter this site");
}else{
    console.log("You must be 18+ to enter this site");
}

let time = 12;

if(time >= 0 && time <= 11){
    console.log("good morning")
}else if(time >= 12 && time <= 17){
    console.log("good afternoon")
}else if(time >= 18 && time <= 23){
    console.log("good night")
}else{
    console.log("Invalid time")
}

switch(true){
    case (time >= 0 && time  <= 11):
        console.log("good morning");
        break;
    case (time >= 12 && time  <= 17):
        console.log("good Afternoon");
        break;
    case (time >= 18 && time  <= 23):
        console.log("good Night");
        break;
    default:
        console.log("Invalid Time");
}

function getGreeting(time){
    if(time >= 0 && time <= 11) return "good morning";
    if(time >= 12 && time <= 17) return "good Afternoon";
    if(time >= 18 && time <= 23) return "good night";
    return "Invalid time"
}

console.log(getGreeting(time));

const now = new Date();
const hour =  now.getHours();

console.log(getGreeting(hour));
