import { test,expect } from "@playwright/test";

test("function to get api"   , async ({ request }) => {
   const res=await request.get('https://jsonplaceholder.typicode.com/posts');

   const  status= res.status();
   console.log(status);
   expect(status).toBe(200);
   const responsebody=await res.json();
    console.log(responsebody);

    expect(responsebody[0].id).toBe(1);

    expect(responsebody[1].title).toBe('qui est');

   console.log(res);
});


