// /app/api/comunication-users/[id]/route.ts
import usersData from "../../../../Comunicationusers.json"; // შენი JSON ფაილის import

// GET მეთოდი - მომხმარებლის მონაცემების წამოღება
// export async function GET(request: Request, { params }: { params: { id: string } }) {
//   const { id } = params; // მიიღეთ ID პარამეტრი URL-დან

//   // მოძებნეთ მომხმარებელი, რომლის id-იც შეესაბამება
//   const user = usersData.find((user) => user.id === parseInt(id));

//   if (!user) {
//     return new Response(JSON.stringify({ error: 'User not found' }), {
//       status: 404,
//       headers: {
//         'Content-Type': 'application/json',
//       },
//     });
//   }

//   // მომხმარებლის მონაცემების დაბრუნება
//   return new Response(JSON.stringify({ user }), {
//     status: 200,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });
// }

// PATCH მეთოდი - მომხმარებლის მონაცემების განახლება
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;  // await-ით მივიღებთ `params`-ის მნიშვნელობას (რომელიც Promise-ია)
  
  // მიიღეთ რედაქტირებული მონაცემები
  const updatedData = await request.json();

  // ID-ს უნდა გადავაკეთოთ რიცხვში, რომ შევადაროთ JSON-ის "id"-თან
  const userIndex = usersData.findIndex((user) => user.id === parseInt(id));

  if (userIndex === -1) {
    // თუ მომხმარებელი ვერ მოიძებნა
    return new Response(JSON.stringify({ error: 'User not found' }), {
      status: 404,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // განახლება მომხმარებლის მონაცემები
  usersData[userIndex] = { ...usersData[userIndex], ...updatedData };

  // ამ შემთხვევაში, JSON მონაცემები ვაბრუნებთ
  return new Response(JSON.stringify({ user: usersData[userIndex] }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

