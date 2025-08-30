import users from "../../../../fake_Users.json"

// ასე ქმნი ასლს, რომელსაც უკვე შეგიძლია შეცვლა

export async function GET() {
  return Response.json({ users });
}

