const distance:  number[] = [150, 200, 120, 300, 180]
function avgDistance(data: number[]): number {
    let sum: number = 0;
    let i: number = 0;
    while (i < data.length){
        sum += data[i];
        i++;
    }
    return data.length > 0 ? sum / data.length : 0;  
}
const average: number = avgDistance(distance)
console.log(`Средняя дистанция: ${average}`)
console.log("Все дистанции:", distance)
console.log("Количество дистанций:", distance.length)