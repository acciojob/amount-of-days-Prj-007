//your JS code here. If required.
function daysOfAYear(num){
	if(num%400===0 || (num%4==00 && num%100!==0)){
		return 366;
	}
	else{
		return 365;
	}
	
}
const year = Number(prompt("Enter a year:"));
console.log(daysOfAYear(year));