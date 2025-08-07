function union (input: string | number): void {
    if (typeof input == "string"){
        console.log(`${input.length} ký tự`);
    } else if (typeof input == "number"){
        if (input % 2 == 0){
            console.log("day la so chan");
        }else {
            console.log("day la so le");
        }
    }
}
union("demo124");
union(10);
union(5);