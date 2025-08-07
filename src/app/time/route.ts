// 此方式，当build后不管怎么刷新页面也不会改变，除非重新build
export const dynamic = "force-static";
// 此方式，当build后会根据设置的值变化，不用重新build
export const revalidate = 5;

export async function GET() {
    return Response.json({ time: new Date().toLocaleTimeString() });
}