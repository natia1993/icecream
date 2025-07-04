import * as fs from 'fs'; // fs - ფაილის სისტემასთან სამუშაოდ
import path from 'path';

const filePath = path.join(process.cwd(), 'administrators.json'); // ფაილის სრულად გზა

// POST ფუნქცია, რომელიც მომხმარებლის მონაცემებს დაამატებს JSON ფაილში
export async function POST(req: Request) {
  const body: {
   
    email: string;
    password: string;
  } = await req.json();

  // JSON ფაილიდან არსებული მომხმარებლების ჩამოტვირთვა
  let users = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  // ახალი მომხმარებლის მონაცემების დამატება
  users.push({
   
    email: body.email,
    password: body.password,
  });

  // ფაილის განახლება
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return new Response(
    JSON.stringify({
      message: "User registered successfully",
      body,
    }),
    {
      status: 200,
    }
  );
}
