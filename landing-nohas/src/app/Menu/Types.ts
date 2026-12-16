export type ProductUnit ="kg"|"cm"|"piece"|"pack"|"box"|"bag"|"portion"|"container"|"Dozen";
export type ProductStorage= |"fresh"|"frozen"|"chilled"|"cooked";
export type PreparationType= |"ready-to-cook"|"ready-to-eat"|"ready-to-heat";

export type Product ={
id:string;
name:string;
slug:string;
description:string;
price?:number;
unitNumber:number;
unit:ProductUnit;
storage:ProductStorage[];
preparation:PreparationType;
image?:string;
isAvailable:boolean;
}
export type Category ={
    id:string;
    name:string;
    slug:string;
    description:string;
    image?:string;
    children?:Category[];
    products:Product[];
}





