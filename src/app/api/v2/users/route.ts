type UserV2 = {
    id: string,
    email: string,
    fullName: string,
    createAt: string,
    name: {
        first: string,
        last: string,
        middle?:string
    },
    status: "active" | "inactive" | "suspended",
    lastLoginAt: string | null,
    profile: {
        avatar: string | null,
        title: string | null
    }
}

export async function GET() {
    const users: UserV2[] = [
        {
            id: "55-61254",
            email: "jsijjc@example.com",
            fullName: "jsijjc",
            createAt: "2025-2-3",
            name: {
                first: "jsd",
                last: "shww"
            },
            status: "active",
            lastLoginAt: "2025-56-12",
            profile: {
                avatar: "hehphcos/sji",
                title: "shhc"
            }
        },
    ];
    return Response.json(users);
}