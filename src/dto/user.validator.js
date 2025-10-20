export const validateUser = (data) => {
    if (!data.username || typeof data.username !== "string") {
        throw new Error("Invalid or missing username");
    }
    if (!data.password || typeof data.password !== "string") {
        throw new Error("Invalid or missing password");
    }
    return true;
}