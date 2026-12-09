export type Product = { id:number; name:string; subtitle:string; price:number; category:string; image:string; badge?:string };
export const products: Product[] = [
{id:1,name:"سرم روشن‌کننده ویتامین C",subtitle:"درخشان‌کننده و یکنواخت‌کننده پوست",price:1280000,category:"سرم",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",badge:"پرفروش"},
{id:2,name:"کرم آبرسان عمیق",subtitle:"رطوبت‌رسانی ماندگار با بافت سبک",price:960000,category:"مرطوب‌کننده",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&q=85"},
{id:3,name:"ژل شوینده ملایم",subtitle:"پاکسازی روزانه بدون ایجاد خشکی",price:720000,category:"پاک‌کننده",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=85"},
{id:4,name:"کرم بازسازی شب",subtitle:"تغذیه و مراقبت در طول شب",price:1450000,category:"مراقبت شب",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85"}];
export const toman = (value:number) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
