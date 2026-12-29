
function identity<T>(value: T): T {
    return value;
}

console.log(identity<string>("Hiren"));
console.log(identity<number>(100));

interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

interface User {
    id: number;
    name: string;
    email: string;
}

function createResponse<T>(
    data: T,
    message: string
): ApiResponse<T> {
    return {
        success: true,
        data,
        message
    };
}

const user: User = {
    id: 1,
    name: "Hiren",
    email: "hiren@example.com"
};

const response = createResponse<User>(
    user,
    "User fetched successfully"
);

console.log(response);

// Generic class
class DataStore<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return [...this.items];
    }
}

const userStore = new DataStore<User>();
userStore.add(user);

console.log(userStore.getAll());
