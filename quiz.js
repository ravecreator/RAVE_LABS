function getMonthName(month) {

    if (month < 1 || month > 12) return "Invalid Month";

    let months_name = [
        "January", "February", "March",
        "April", "May", "June",
        "July", "August", "September",
        "October", "November", "December"
    ];

    if (month == 1) return months_name[0];
    if (month == 2) return months_name[1];
    if (month == 3) return months_name[2];
    if (month == 4) return months_name[3];
    if (month == 5) return months_name[4];
    if (month == 6) return months_name[5];
    if (month == 7) return months_name[6];
    if (month == 8) return months_name[7];
    if (month == 9) return months_name[8];
    if (month == 10) return months_name[9];
    if (month == 11) return months_name[10];
    if (month == 12) return months_name[11];

}

module.exports = getMonthName;