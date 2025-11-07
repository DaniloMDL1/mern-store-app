export type UserType = {
    _id: string,
    clerkUserId: string,
    username: string,
    email: string,
    avatarImg?: string,
    isAdmin: boolean,
    createdAt: Date,
    updatedAt: Date
}