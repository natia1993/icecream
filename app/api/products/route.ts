import data from "../../../Ingredient.json";
import { Ingredient } from "../../(auth)/manager-sections/Inventar/ingredienttype";

export async function GET() {
  // GET მეთოდი იღებს მონაცემებს
  return Response.json({ data });
}

export async function POST(req: Request) {
  try {
    // მონაცემების მიღება პოსტისგან
    const body: Ingredient = await req.json();
    
    // დროებით დამატება JSON ფაილში (ამ შემთხვევაში არა მუდმივად)
    if(data.length<5){
       data.push(body);
    }
   

    // წარმატებული პასუხის დაბრუნება
    return Response.json(
      {
        message: "Ingredient added successfully",  // წარმატების შეტყობინება
        data: body,  // დამატებული მონაცემი
      },
      { status: 201 } // HTTP სტატუსი 201 (Created)
    );
  } catch (error: unknown) {
    // შეცდომის დამუშავება
    if (error instanceof Error) {
      // თუ შეცდომა არის ტიპის Error
      return Response.json(
        {
          message: "Failed to add ingredient",  // შეცდომის შეტყობინება
          error: error.message,  // შეცდომის ტექსტი
        },
        { status: 500 } // HTTP სტატუსი 500 (Internal Server Error)
      );
    } else {
      // ზოგადი შეცდომის დამუშავება, თუ არ არის `Error` ტიპი
      return Response.json(
        {
          message: "An unknown error occurred",
        },
        { status: 500 }
      );
    }
  }
}
