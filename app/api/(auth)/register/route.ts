import users from "../../../../administrators.json"
export async function POST(
  req: Request
) {
  const body: {
    username: string;
    password:string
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
// export async function GET(
//   req: Request
// ) {
//   return new Response(
//     JSON.stringify(
//       {
//         users,
//       }
//     ),
//     {
//       status: 200,
//     }
//   );
// }