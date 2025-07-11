export type Status={
  color:string;
  text:string;
}
export type UpdateType = {
  id:string
  nakveti: string;
  product: string // შესაძლებელია სტატუსების რამდენიმე ვარიანტის შექმნა
  status:Status// სტატუსის ფერი
  action:string;

};
