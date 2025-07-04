import users from "../../../../administrators.json"



export async function POST(
  req: Request
) {
  const body: {
    username: string;
  } =
    await req.json();
  users.push(
    body as never
  );
  return Response.json(
    {
      message:
        "ok",
      body,
    }
  );
}