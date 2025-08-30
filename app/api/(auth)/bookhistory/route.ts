import users from "../../../bookhistory.json"

// ასე ქმნი ასლს, რომელსაც უკვე შეგიძლია შეცვლა

export async function GET() {
  return Response.json({ users });
}
export async function PATCH(req: Request) {
  const body: { color: string; status: string;  id:string} = await req.json();
   console.log('PATCH body:', body);  // დამატებული console.log

  // Find the item by id and update it
  const updatedUpdates = users.map(item => 
    item.id === body.id ? { ...item, color:body.color, status: body.status} : item
  );

  // Clear the current updates array and update it with the modified updates
  users.length = 0;
  users.push(...updatedUpdates); 

  return Response.json({ message: "ok", body });
}