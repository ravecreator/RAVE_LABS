function getMonthName(month){
    if(month< 1 || month > 12) return "Invalid Month"
    const monthname = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    if(month==1) return monthname[0];
    if(month==2) return monthname[1];
    if(month==3) return monthname[2];
    if(month==4) return monthname[3];
    if(month==5) return monthname[4];
    if(month==6) return monthname[5];
    if(month==7) return monthname[6];
    if(month==8) return monthname[7];
    if(month==9) return monthname[8];
    if(month==10) return monthname[9];
    if(month==11) return monthname[10];
    if(month==12) return monthname[11];
}

console.log(getMonthName(8));
console.log(getMonthName(12));

module.exports = getMonthName;