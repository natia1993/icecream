import usersData from "../../../../administrators.json"; 
interface User {
  email: string;
  password: string;
}

// Import users and cast it to the correct type
// Your fake "database" from a JSON file



// Cast usersData to type User[] to let TypeScript know its structure
const users: User[] =
  usersData;

// POST handler to log the user in
export async function POST(
  req: Request,
  
  
) {
  const body =
    await req.json();
  //    users.push(
  //   body as never
  // );

  const findUser =
    users.find(
      (
        user
      ) =>
        user.email ===
        body.email
    );

  if (
    !findUser
  ) {
    return new Response(
      JSON.stringify(
        {
          message:
            "User not found",
        }
      ),
      {
        status: 404,
      }
    );
  }

  if (
    findUser.password !==
    body.password
  ) {
    return new Response(
      JSON.stringify(
        {
          message:
            "Password is incorrect",
        }
      ),
      {
        status: 401,
      }
    );
  }

  return new Response(
    JSON.stringify(
      {
        message:
          "Logged in successfully",
      }
    ),
    {
      status: 200,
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