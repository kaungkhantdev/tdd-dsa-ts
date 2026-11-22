// Can not test, it is fragile
function isSundayUnTestable()
{
    let date = new Date();
    return date.getDay() == 0;
}

// Solution: use own dependency
function isSunday(date: Date)
{
    return date.getDay() == 0;
}