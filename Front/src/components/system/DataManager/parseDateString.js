export default function parseDateTimeString(date){
    const dateString = date.split("T")[0].split("-").reverse().join("/");
    const hourString = date.split("T")[1].split(".")[0];
    return {
        date: dateString,
        hours: hourString
    }
}