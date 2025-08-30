import usersData from "../../../Comunicationusers.json"


// აქაც შეიძლება, რომ უბრალოდ return აკეთო, თუ არ გჭირდება რაიმე სხვა დამატებითი ოპერაცია
export async function GET() {
  // ამ შემთხვევაში, `usersData` უკვე არის მონაცემები, ასე რომ არ არის საჭირო დამატებითი ასლი.
  return new Response(
    JSON.stringify(
      {
        users:
          usersData,
      }
    ),
    {
      status: 200, // ვარიანტი რომლითაც შეგიძლია სტატუსი დააბრუნო
      headers:
        {
          "Content-Type":
            "application/json", // რო გითხრას რომ JSON ფორმატშია
        },
    }
  );
}


// POST Method to add a new order
export async function POST(req: Request) {
  try {
    const body = await req.json();  // Parse the incoming JSON request body

    // Validate the required fields in the body
    const missingFields: string[] = [];

    // Check if any required fields are missing
    if (!body.customer) missingFields.push("customer");
    if (!body.product) missingFields.push("product");
    if (!body.time) missingFields.push("time");
    if (!body.price) missingFields.push("price");
    if (!body.quantity) missingFields.push("quantity");
    if(!body.status) missingFields.push("status")

    // If there are missing fields, return an error response
    if (missingFields.length > 0) {
      return new Response(
        JSON.stringify({
          message: `Missing required fields: ${missingFields.join(", ")}`,
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Generate a new order object
    const newOrder = {
      id: usersData.length + 1,  // ID-ს ავტომატურად გენერირება არსებული მონაცემების სიგრძით
      orderNumber:`#${body.orderNumber}`,  // შეკვეთის ნომრის გენერირება
      product: body.product,
      customer: body.customer,
      status: body.status || 'დამუშავება',  // სტატუსი, თუ არ არის მოცემული, გამოიყენება დეფოლტი
      details: body.details || 'ნახვა',  // დეტალების დეფოლტი
      number: body.number || '',  // ტელეფონის ნომერი (optional)
      address: body.address || '',  // მისამართი (optional)
      time: body.time,
      price: body.price,
      quantity: body.quantity,
      note: body.note || '',
      color: body.color || 'green',  
      eMail:body.eMail||''
    };

    // Add the new order to the orders data array
    usersData.push(newOrder);

    // Send a success response with the new order added (in-memory)
    return new Response(
      JSON.stringify({ message: "Order added successfully", newOrder }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    if (error instanceof Error) {
      return new Response(
        JSON.stringify({ message: "Failed to add order", error: error.message }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    } else {
      // If the error is not an instance of Error, handle it here
      return new Response(
        JSON.stringify({ message: "Unknown error", error: String(error) }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }
}
