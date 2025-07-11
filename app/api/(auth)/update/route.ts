import updates from "../../../../update.json";
import { Status} from "../../../(auth)/manager-sections/Update/Update";

// So creating a mutable copy
export async function GET() {
  return Response.json({ updates });
}

export async function PATCH(req: Request) {
  const body: { id: string; status: Status } = await req.json();

  // Find the item by id and update it
  const updatedUpdates = updates.map(item => 
    item.id === body.id ? { ...item, status: body.status } : item
  );

  // Clear the current updates array and update it with the modified updates
  updates.length = 0;
  updates.push(...updatedUpdates); 

  return Response.json({ message: "ok", body });
}
