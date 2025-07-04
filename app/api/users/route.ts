import usersData from "../../../administrators.json"

const  users = [...usersData]; // ასე ქმნი ასლს, რომელსაც უკვე შეგიძლია შეცვლა

export async function GET() {
  return Response.json({ users });
}

export async function POST(req: Request) {
  const body:{username:string} = await req.json();
  users.push(body as never);
  return Response.json({ message: "ok", body });
}