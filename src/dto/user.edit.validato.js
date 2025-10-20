export const validateEditUser = (data) => {
    if(data.username && typeof data.username !== "string") {
        throw new Error("Invalid username");
    }
    if(data.password && typeof data.password !== "string") {
        throw new Error("Invalid password");
    }
    
    return true;
}